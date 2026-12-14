# NexCraft

Three independent apps that share one JSON API:

```
NC/
├─ client/   Public marketing website (React + Vite)  → http://localhost:5173
├─ admin/    Private studio console (React + Vite)    → http://localhost:5174
└─ server/   Express + MongoDB API                     → http://localhost:5000
```

The public site never bundles or imports admin code, and the console never
imports server code. They only share the HTTP JSON contract.

## 1. API

```powershell
cd NC/server
copy .env.example .env      # first time: set MONGO_URI, JWT_SECRET
npm install
npm run dev
```

Create the first administrator:

```powershell
npm run create-admin -- "Your Name" you@example.com "StrongPassword123"
```

## 2. Public website

```powershell
cd NC/client
npm install
npm run dev                 # http://localhost:5173
npm run build               # static output in client/dist
```

Public content is static (`src/data/serviceCatalog.js`); the only API calls are
`POST /api/enquiries` and `GET /api/health`.

## 3. Admin console (separate app)

```powershell
cd NC/admin
npm install
npm run dev                 # http://localhost:5174
npm run build               # static output in admin/dist
```

Environment (`.env`, optional):

```
VITE_API_BASE_URL=http://localhost:5000
VITE_PUBLIC_SITE_URL=http://localhost:5173
```

Sign in at `http://localhost:5174/login`.

Because the console is a separate deployment, point its host at `admin/dist`
(e.g. `admin.example.com`) and keep the public site on `example.com`. Add the
console origin to the API's `ADMIN_URL` so CORS allows it:

```
CLIENT_URL=https://example.com,https://www.example.com
ADMIN_URL=https://admin.example.com
```

## Routes

Public website: `/`, `/about`, `/work`, `/services`, `/services/*`, `/faq`,
`/reviews`, `/process`, `/contact`, `/start-project`, `/privacy`, `/terms`.
There is no `/admin` route on the public site anymore.

Admin console: `/login`, `/` (dashboard), `/enquiries`, `/contacts`,
`/portfolio`, `/testimonials`, `/faqs`.

## Security notes

- Admin routes require a `Bearer` JWT; the console stores it in `localStorage`.
- Login attempts are limited per IP + email; public form submissions are rate
  limited as well.
- Update requests are validated and whitelisted on the server; public reads only
  return published/active content.
