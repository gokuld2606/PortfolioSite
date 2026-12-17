# Gokul D — Portfolio & Owner Studio

Interactive multi-section portfolio built with **React, TypeScript, Tailwind CSS, Vite**, and an **Express** API (`server/` locally, `api/` serverless on Vercel).

## Features
- **Non-scrolling multi-section navigation** (`Home`, `Projects`, `Skills`, `Experience`, `Certs & Honors`, `Owner Studio`)
- **5 switchable light themes** with crisp dark-ink typography and minimal line-art SVG illustrations
- **Home hero** with portrait photo frame, resume download, and brand-logo contact links (Gmail, Phone, LinkedIn, GitHub)
- **Authenticated Owner Studio** to add/edit/delete projects, skills, certifications, achievements, internships, education, portrait photo, and resume PDF

## Local Development

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001`
- Default Owner Studio passcode: `gokul@2026` (override via `ADMIN_PASSWORD` in `.env`)

## Deploy to Vercel (Recommended — Full Backend + Cloud Persistence)

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com), click **Add New → Project** and import your GitHub repo (`vercel.json` is pre-configured).
3. Under **Environment Variables**, add:
   - `ADMIN_PASSWORD` = your chosen private passcode
   - `SESSION_SECRET` = any random 32+ character string
4. Deploy!
5. *(Recommended for live edits in Owner Studio)* In your Vercel project dashboard, go to **Storage → Create Database → Upstash Redis** (free tier) and connect it to your project, then redeploy. Vercel automatically adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` so any new skills, projects, certifications, or photos you add in Owner Studio persist globally for all visitors.

## Deploy to Netlify (Static Hosting)

1. Push this repository to GitHub.
2. In [Netlify](https://app.netlify.com), click **Add new site → Import an existing project** (`netlify.toml` is pre-configured).
3. To update live content permanently on a static-only host, edit in **Owner Studio**, click **Export JSON**, replace `shared/initialPortfolio.json`, and push to GitHub.
