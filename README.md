# React + Vite

Hello! You can acces to my PortFolio whith this link: 

- react-portfolio-av.vercel.app

## Full‑Stack upgrade (API + MongoDB Atlas)

This repo now includes a small backend API in `server/`:

- **Express API** with endpoints like `POST /api/contact`
- **MongoDB Atlas** persistence (stores contact messages)

### Quick start (local)

Frontend:

```bash
npm i
npm run dev
```

Backend:

```bash
cd server
npm i
cp env.example .env
npm run dev
```

Notes:

- In dev, the frontend calls `/api/*` and Vite proxies to `http://localhost:5050`.
- For production, set `VITE_API_BASE_URL` (see `env.example`) to your deployed API origin.
