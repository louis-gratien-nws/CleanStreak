# CleanStreak App

PWA moderne mobile-first pour gamifier les taches menageres avec streak, points, niveaux et achievements.

## Stack

- Frontend: Vue 3, Vite, Composition API, Pinia, Vue Router, TailwindCSS, Vite PWA plugin
- Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, dotenv, Zod
- Autres: Axios, Service Worker (offline/cache), animations UI

## Structure

```text
cleanstreak-app/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      services/
      utils/
      app.js
      server.js
  frontend/
    src/
      components/
      views/
      stores/
      router/
      services/
      composables/
      assets/
      styles/
      App.vue
      main.js
    public/
      icons/
      manifest.json
  README.md
```

## Fonctionnalites

- Auth complete: inscription, connexion, JWT, route protection
- Gestion taches: CRUD + completion journaliere
- Winstreak: incrementation si taches quotidiennes completes, reset si jour manque
- Points et niveaux automatiques
- Achievements avec bonus points et notifications
- UI iOS-like: glassmorphism, coins arrondis, animations fluides
- PWA installable avec offline support

## Prerequis

- Node.js 18+
- npm 9+
- MongoDB local (ou Atlas)

## Installation

Depuis `cleanstreak-app`:

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

Alternative en une commande:

```bash
npm run install:all
```

## Setup MongoDB

1. Copier `backend/.env.example` vers `backend/.env`
2. Configurer la variable:

```env
MONGO_URI=mongodb://127.0.0.1:27017/cleanstreak
JWT_SECRET=change_me_with_a_long_secret
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

3. Copier `frontend/.env.example` vers `frontend/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

## Run Backend

```bash
npm --prefix backend run dev
```

Backend API disponible sur `http://localhost:5000`.

## Run Frontend

```bash
npm --prefix frontend run dev
```

Frontend disponible sur `http://localhost:5173`.

## Run Full App (une commande)

```bash
npm run dev
```

Cette commande lance backend + frontend en parallele.

## Build Production

```bash
npm run build
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Tasks

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `POST /api/tasks/:id/complete`

### Achievements

- `GET /api/achievements`
- `GET /api/user/achievements`

### Stats

- `GET /api/stats`

## PWA

- Manifest: `frontend/public/manifest.json`
- Service Worker: `frontend/src/sw.js`
- Installation mobile supportee (display standalone)
- Cache des assets + navigation offline
