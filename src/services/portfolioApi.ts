import { initialPortfolio } from '../data/initialPortfolio';
import type { PortfolioData } from '../types/portfolio';

const LOCAL_STORAGE_KEY = 'gokul_portfolio_data_v1';
const LOCAL_AUTH_KEY = 'gokul_portfolio_local_auth';

export type CollectionName =
  | 'projects'
  | 'skills'
  | 'experience'
  | 'education'
  | 'certifications'
  | 'achievements';

function readLocalPortfolio(): PortfolioData {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as PortfolioData;
  } catch {
    // ignore corrupted local storage
  }
  return initialPortfolio;
}

function writeLocalPortfolio(data: PortfolioData): void {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export async function fetchPortfolio(): Promise<{ data: PortfolioData; serverOnline: boolean }> {
  try {
    const healthRes = await fetch('/api/health', { credentials: 'include' });
    const healthType = healthRes.headers.get('content-type') || '';
    if (!healthRes.ok || !healthType.includes('application/json')) {
      throw new Error('API unavailable');
    }
    const health = (await healthRes.json()) as { ok?: boolean; persistent?: boolean };

    const res = await fetch('/api/portfolio', { credentials: 'include' });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      throw new Error('Portfolio API unavailable');
    }
    const remoteData = (await res.json()) as PortfolioData;

    // If serverless is running without a cloud DB yet (persistent: false), keep localStorage edits
    // if present, otherwise seed with remoteData.
    if (health.persistent === false) {
      const hasLocal = Boolean(localStorage.getItem(LOCAL_STORAGE_KEY));
      return {
        data: hasLocal ? readLocalPortfolio() : remoteData,
        serverOnline: false,
      };
    }

    writeLocalPortfolio(remoteData);
    return { data: remoteData, serverOnline: true };
  } catch {
    return { data: readLocalPortfolio(), serverOnline: false };
  }
}

export async function checkAuthStatus(serverOnline: boolean): Promise<boolean> {
  if (!serverOnline) {
    return localStorage.getItem(LOCAL_AUTH_KEY) === 'true';
  }
  try {
    const res = await fetch('/api/auth/status', { credentials: 'include' });
    if (!res.ok) return false;
    const json = (await res.json()) as { authenticated: boolean };
    return Boolean(json.authenticated);
  } catch {
    return false;
  }
}

export async function loginOwner(
  password: string,
  serverOnline: boolean
): Promise<{ ok: boolean; error?: string }> {
  // Always try the backend auth endpoint first if present (even when persistent is false on Vercel
  // so ADMIN_PASSWORD env var is respected!). Fall back to local check on purely static hosts.
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ password }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const json = (await res.json().catch(() => ({}))) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok) {
        return { ok: false, error: json.error || 'Invalid passcode' };
      }
      if (!serverOnline) {
        localStorage.setItem(LOCAL_AUTH_KEY, 'true');
      }
      return { ok: Boolean(json.authenticated) };
    }
  } catch {
    // Fall through to static check
  }

  if (password === 'gokul@2026') {
    localStorage.setItem(LOCAL_AUTH_KEY, 'true');
    return { ok: true };
  }
  return { ok: false, error: 'Invalid passcode' };
}

export async function logoutOwner(serverOnline: boolean): Promise<void> {
  localStorage.removeItem(LOCAL_AUTH_KEY);
  if (serverOnline) {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' }).catch(() => {});
  }
}

export async function changeOwnerPassword(
  currentPassword: string,
  newPassword: string,
  serverOnline: boolean
): Promise<{ ok: boolean; error?: string }> {
  if (!serverOnline) {
    return {
      ok: false,
      error: 'Connect Upstash Redis on Vercel (or set ADMIN_PASSWORD env var) to persist password changes.',
    };
  }
  const res = await fetch('/api/auth/password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok) return { ok: false, error: json.error || 'Could not update password' };
  return { ok: true };
}

export async function updateProfile(
  profilePatch: Partial<PortfolioData['profile']>,
  current: PortfolioData,
  serverOnline: boolean
): Promise<PortfolioData> {
  if (!serverOnline) {
    const updated: PortfolioData = {
      ...current,
      profile: { ...current.profile, ...profilePatch },
    };
    writeLocalPortfolio(updated);
    return updated;
  }
  const res = await fetch('/api/profile', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(profilePatch),
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error || 'Failed to update profile');
  }
  return (await res.json()) as PortfolioData;
}

export async function uploadAsset(
  kind: 'photo' | 'resume',
  file: File,
  current: PortfolioData,
  serverOnline: boolean
): Promise<PortfolioData> {
  if (!serverOnline) {
    if (file.size > 2 * 1024 * 1024) {
      throw new Error('In browser-only mode, please keep uploaded files under 2 MB.');
    }
    const dataUrl = await readFileAsDataUrl(file);
    return updateProfile(
      kind === 'photo' ? { photoUrl: dataUrl } : { resumeUrl: dataUrl },
      current,
      false
    );
  }

  const form = new FormData();
  form.append('file', file);
  const res = await fetch(`/api/upload/${kind}`, {
    method: 'POST',
    credentials: 'include',
    body: form,
  });
  const json = (await res.json().catch(() => ({}))) as {
    portfolio?: PortfolioData;
    error?: string;
  };
  if (!res.ok || !json.portfolio) {
    throw new Error(json.error || `Failed to upload ${kind}`);
  }
  return json.portfolio;
}

export async function addCollectionItem<T extends object>(
  collection: CollectionName,
  item: T & { id?: string },
  current: PortfolioData,
  serverOnline: boolean
): Promise<PortfolioData> {
  if (!serverOnline) {
    const newItem = { ...item, id: item.id || `${collection}-${Date.now()}` };
    const updated: PortfolioData = {
      ...current,
      [collection]: [newItem, ...(current[collection] as unknown[])],
    } as PortfolioData;
    writeLocalPortfolio(updated);
    return updated;
  }
  const res = await fetch(`/api/${collection}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(item),
  });
  const json = (await res.json().catch(() => ({}))) as {
    portfolio?: PortfolioData;
    error?: string;
  };
  if (!res.ok || !json.portfolio) {
    throw new Error(json.error || `Failed to add item to ${collection}`);
  }
  return json.portfolio;
}

export async function updateCollectionItem<T extends { id: string }>(
  collection: CollectionName,
  id: string,
  item: Partial<T>,
  current: PortfolioData,
  serverOnline: boolean
): Promise<PortfolioData> {
  if (!serverOnline) {
    const list = (current[collection] as Array<{ id: string }>).map((entry) =>
      entry.id === id ? { ...entry, ...item, id } : entry
    );
    const updated = { ...current, [collection]: list } as PortfolioData;
    writeLocalPortfolio(updated);
    return updated;
  }
  const res = await fetch(`/api/${collection}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(item),
  });
  const json = (await res.json().catch(() => ({}))) as {
    portfolio?: PortfolioData;
    error?: string;
  };
  if (!res.ok || !json.portfolio) {
    throw new Error(json.error || `Failed to update ${collection} item`);
  }
  return json.portfolio;
}

export async function deleteCollectionItem(
  collection: CollectionName,
  id: string,
  current: PortfolioData,
  serverOnline: boolean
): Promise<PortfolioData> {
  if (!serverOnline) {
    const list = (current[collection] as Array<{ id: string }>).filter((entry) => entry.id !== id);
    const updated = { ...current, [collection]: list } as PortfolioData;
    writeLocalPortfolio(updated);
    return updated;
  }
  const res = await fetch(`/api/${collection}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  const json = (await res.json().catch(() => ({}))) as {
    portfolio?: PortfolioData;
    error?: string;
  };
  if (!res.ok || !json.portfolio) {
    throw new Error(json.error || `Failed to delete item from ${collection}`);
  }
  return json.portfolio;
}
