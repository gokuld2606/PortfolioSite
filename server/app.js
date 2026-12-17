import express from 'express';
import cookieParser from 'cookie-parser';
import multer from 'multer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const AUTH_FILE = path.join(DATA_DIR, 'auth.json');
const SEED_FILE = path.join(ROOT_DIR, 'shared', 'initialPortfolio.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const SESSION_COOKIE = 'portfolio_session';
const VALID_COLLECTIONS = new Set([
  'projects',
  'skills',
  'experience',
  'education',
  'certifications',
  'achievements',
]);

const IS_VERCEL = process.env.VERCEL === '1' || Boolean(process.env.VERCEL_ENV);
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const HAS_REDIS = Boolean(REDIS_URL && REDIS_TOKEN);

const REDIS_PORTFOLIO_KEY = 'gokul_portfolio:data:v1';
const REDIS_AUTH_KEY = 'gokul_portfolio:auth:v1';

function readSeedPortfolio() {
  const candidate = fs.existsSync(SEED_FILE)
    ? SEED_FILE
    : path.join(process.cwd(), 'shared', 'initialPortfolio.json');
  return JSON.parse(fs.readFileSync(candidate, 'utf8'));
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function signToken(secret, ttlMs = 1000 * 60 * 60 * 24 * 7) {
  const payload = Buffer.from(
    JSON.stringify({ role: 'owner', exp: Date.now() + ttlMs }),
    'utf8'
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token, secret) {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return parsed.role === 'owner' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

async function redisCommand(command) {
  const res = await fetch(REDIS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  });
  if (!res.ok) {
    throw new Error(`Redis error (${res.status})`);
  }
  const json = await res.json();
  return json.result;
}

function createStorageAdapter() {
  if (HAS_REDIS) {
    return {
      mode: 'redis',
      persistent: true,
      async getPortfolio() {
        const raw = await redisCommand(['GET', REDIS_PORTFOLIO_KEY]);
        if (raw) return JSON.parse(raw);
        const seed = readSeedPortfolio();
        await redisCommand(['SET', REDIS_PORTFOLIO_KEY, JSON.stringify(seed)]);
        return seed;
      },
      async savePortfolio(data) {
        await redisCommand(['SET', REDIS_PORTFOLIO_KEY, JSON.stringify(data)]);
      },
      async getAuth() {
        const raw = await redisCommand(['GET', REDIS_AUTH_KEY]);
        if (raw) return JSON.parse(raw);
        const defaultPassword = process.env.ADMIN_PASSWORD || 'gokul@2026';
        const salt = crypto.randomBytes(16).toString('hex');
        const auth = {
          salt,
          passwordHash: hashPassword(defaultPassword, salt),
          sessionSecret:
            process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
          updatedAt: new Date().toISOString(),
        };
        await redisCommand(['SET', REDIS_AUTH_KEY, JSON.stringify(auth)]);
        return auth;
      },
      async saveAuth(auth) {
        await redisCommand(['SET', REDIS_AUTH_KEY, JSON.stringify(auth)]);
      },
    };
  }

  if (IS_VERCEL) {
    // Ephemeral serverless fallback when deployed to Vercel without Redis storage connected yet
    const defaultPassword = process.env.ADMIN_PASSWORD || 'gokul@2026';
    const salt = crypto.createHash('sha256').update(defaultPassword).digest('hex').slice(0, 32);
    const ephemeralAuth = {
      salt,
      passwordHash: hashPassword(defaultPassword, salt),
      sessionSecret:
        process.env.SESSION_SECRET ||
        crypto.createHash('sha256').update(`session:${defaultPassword}`).digest('hex'),
      updatedAt: new Date().toISOString(),
    };

    return {
      mode: 'vercel-ephemeral',
      persistent: false,
      async getPortfolio() {
        return readSeedPortfolio();
      },
      async savePortfolio() {
        throw new Error(
          'Cloud storage is not connected. Attach Upstash Redis in Vercel Storage or use Export JSON.'
        );
      },
      async getAuth() {
        return ephemeralAuth;
      },
      async saveAuth() {
        throw new Error('Passcode updates require Upstash Redis storage or ADMIN_PASSWORD env var.');
      },
    };
  }

  // Local disk persistence
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });

  return {
    mode: 'disk',
    persistent: true,
    async getPortfolio() {
      if (fs.existsSync(PORTFOLIO_FILE)) {
        return JSON.parse(fs.readFileSync(PORTFOLIO_FILE, 'utf8'));
      }
      const seed = readSeedPortfolio();
      fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(seed, null, 2));
      return seed;
    },
    async savePortfolio(data) {
      fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(data, null, 2));
    },
    async getAuth() {
      if (fs.existsSync(AUTH_FILE)) {
        return JSON.parse(fs.readFileSync(AUTH_FILE, 'utf8'));
      }
      const defaultPassword = process.env.ADMIN_PASSWORD || 'gokul@2026';
      const salt = crypto.randomBytes(16).toString('hex');
      const auth = {
        salt,
        passwordHash: hashPassword(defaultPassword, salt),
        sessionSecret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
        updatedAt: new Date().toISOString(),
      };
      fs.writeFileSync(AUTH_FILE, JSON.stringify(auth, null, 2));
      return auth;
    },
    async saveAuth(auth) {
      fs.writeFileSync(AUTH_FILE, JSON.stringify(auth, null, 2));
    },
  };
}

export function createPortfolioApp({ serveStatic = true } = {}) {
  const storageAdapter = createStorageAdapter();
  const app = express();

  app.use(express.json({ limit: '5mb' }));
  app.use(cookieParser());

  if (storageAdapter.mode === 'disk') {
    app.use('/uploads', express.static(UPLOADS_DIR));
  }

  async function isAuthenticated(req) {
    const authConfig = await storageAdapter.getAuth();
    const cookieToken = req.cookies?.[SESSION_COOKIE];
    const bearer = req.headers.authorization?.startsWith('Bearer ')
      ? req.headers.authorization.slice(7)
      : undefined;
    return (
      verifyToken(cookieToken, authConfig.sessionSecret) ||
      verifyToken(bearer, authConfig.sessionSecret)
    );
  }

  async function requireAuth(req, res, next) {
    try {
      if (!(await isAuthenticated(req))) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      next();
    } catch (err) {
      next(err);
    }
  }

  const diskStorage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const prefix = req.path.includes('resume') ? 'resume' : 'photo';
      cb(null, `${prefix}-${Date.now()}${ext}`);
    },
  });

  const activeMulterStorage =
    storageAdapter.mode === 'disk' ? diskStorage : multer.memoryStorage();

  const uploadPhoto = multer({
    storage: activeMulterStorage,
    limits: { fileSize: storageAdapter.mode === 'disk' ? 5 * 1024 * 1024 : 2 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      if (/^image\/(png|jpe?g|webp|gif)$/.test(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error('Only PNG, JPG, WebP, or GIF images are allowed.'));
      }
    },
  });

  const uploadResume = multer({
    storage: activeMulterStorage,
    limits: { fileSize: storageAdapter.mode === 'disk' ? 10 * 1024 * 1024 : 3 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      if (file.mimetype === 'application/pdf') {
        cb(null, true);
      } else {
        cb(new Error('Only PDF files are allowed for resume upload.'));
      }
    },
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      mode: storageAdapter.mode,
      persistent: storageAdapter.persistent,
    });
  });

  app.get('/api/portfolio', async (_req, res, next) => {
    try {
      const data = await storageAdapter.getPortfolio();
      res.json(data);
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/auth/status', async (req, res, next) => {
    try {
      res.json({
        authenticated: await isAuthenticated(req),
        persistent: storageAdapter.persistent,
        mode: storageAdapter.mode,
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/auth/login', async (req, res, next) => {
    try {
      const { password } = req.body || {};
      if (typeof password !== 'string' || !password) {
        return res.status(400).json({ error: 'Password is required' });
      }
      const authConfig = await storageAdapter.getAuth();
      const attempt = hashPassword(password, authConfig.salt);
      const aBuf = Buffer.from(attempt, 'hex');
      const bBuf = Buffer.from(authConfig.passwordHash, 'hex');
      if (aBuf.length !== bBuf.length || !crypto.timingSafeEqual(aBuf, bBuf)) {
        return res.status(401).json({ error: 'Invalid passcode' });
      }
      const token = signToken(authConfig.sessionSecret);
      res.cookie(SESSION_COOKIE, token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 1000 * 60 * 60 * 24 * 7,
      });
      res.json({ authenticated: true, persistent: storageAdapter.persistent });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/auth/logout', (_req, res) => {
    res.clearCookie(SESSION_COOKIE);
    res.json({ authenticated: false });
  });

  app.post('/api/auth/password', requireAuth, async (req, res, next) => {
    try {
      const { currentPassword, newPassword } = req.body || {};
      if (
        typeof currentPassword !== 'string' ||
        typeof newPassword !== 'string' ||
        newPassword.length < 6
      ) {
        return res.status(400).json({ error: 'New password must be at least 6 characters.' });
      }
      const authConfig = await storageAdapter.getAuth();
      const attempt = hashPassword(currentPassword, authConfig.salt);
      if (attempt !== authConfig.passwordHash) {
        return res.status(401).json({ error: 'Current password is incorrect.' });
      }
      const salt = crypto.randomBytes(16).toString('hex');
      await storageAdapter.saveAuth({
        ...authConfig,
        salt,
        passwordHash: hashPassword(newPassword, salt),
        updatedAt: new Date().toISOString(),
      });
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  });

  app.put('/api/profile', requireAuth, async (req, res, next) => {
    try {
      const data = await storageAdapter.getPortfolio();
      data.profile = { ...data.profile, ...(req.body || {}) };
      await storageAdapter.savePortfolio(data);
      res.json(data);
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/upload/photo', requireAuth, uploadPhoto.single('file'), async (req, res, next) => {
    try {
      if (!req.file) return res.status(400).json({ error: 'No image uploaded' });
      const data = await storageAdapter.getPortfolio();
      const photoUrl = req.file.filename
        ? `/uploads/${req.file.filename}`
        : `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
      data.profile.photoUrl = photoUrl;
      await storageAdapter.savePortfolio(data);
      res.json({ photoUrl, portfolio: data });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/upload/resume', requireAuth, uploadResume.single('file'), async (req, res, next) => {
    try {
      if (!req.file) return res.status(400).json({ error: 'No PDF uploaded' });
      const data = await storageAdapter.getPortfolio();
      const resumeUrl = req.file.filename
        ? `/uploads/${req.file.filename}`
        : `data:application/pdf;base64,${req.file.buffer.toString('base64')}`;
      data.profile.resumeUrl = resumeUrl;
      await storageAdapter.savePortfolio(data);
      res.json({ resumeUrl, portfolio: data });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/:collection', requireAuth, async (req, res, next) => {
    try {
      const { collection } = req.params;
      if (!VALID_COLLECTIONS.has(collection)) {
        return res.status(404).json({ error: 'Unknown collection' });
      }
      const data = await storageAdapter.getPortfolio();
      const item = {
        ...(req.body || {}),
        id: req.body?.id || `${collection}-${Date.now()}`,
      };
      data[collection] = [item, ...(data[collection] || [])];
      await storageAdapter.savePortfolio(data);
      res.status(201).json({ item, portfolio: data });
    } catch (err) {
      next(err);
    }
  });

  app.put('/api/:collection/:id', requireAuth, async (req, res, next) => {
    try {
      const { collection, id } = req.params;
      if (!VALID_COLLECTIONS.has(collection)) {
        return res.status(404).json({ error: 'Unknown collection' });
      }
      const data = await storageAdapter.getPortfolio();
      const list = data[collection] || [];
      const idx = list.findIndex((entry) => entry.id === id);
      if (idx === -1) {
        return res.status(404).json({ error: 'Item not found' });
      }
      list[idx] = { ...list[idx], ...(req.body || {}), id };
      data[collection] = list;
      await storageAdapter.savePortfolio(data);
      res.json({ item: list[idx], portfolio: data });
    } catch (err) {
      next(err);
    }
  });

  app.delete('/api/:collection/:id', requireAuth, async (req, res, next) => {
    try {
      const { collection, id } = req.params;
      if (!VALID_COLLECTIONS.has(collection)) {
        return res.status(404).json({ error: 'Unknown collection' });
      }
      const data = await storageAdapter.getPortfolio();
      const before = (data[collection] || []).length;
      data[collection] = (data[collection] || []).filter((entry) => entry.id !== id);
      if (data[collection].length === before) {
        return res.status(404).json({ error: 'Item not found' });
      }
      await storageAdapter.savePortfolio(data);
      res.json({ portfolio: data });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/portfolio/reset', requireAuth, async (_req, res, next) => {
    try {
      const seed = readSeedPortfolio();
      await storageAdapter.savePortfolio(seed);
      res.json(seed);
    } catch (err) {
      next(err);
    }
  });

  app.use((err, _req, res, _next) => {
    res.status(400).json({ error: err.message || 'Request failed' });
  });

  if (serveStatic && fs.existsSync(DIST_DIR)) {
    app.use(express.static(DIST_DIR));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  return app;
}
