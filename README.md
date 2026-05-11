# MiniChat — Fullstack Support Chatbot

A fullstack MVP support chatbot with keyword-based response detection, built with a Node.js/Express backend and a React 19 frontend in a monorepo architecture.

---

## Table of Contents

1. [Architecture](#architecture)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Prerequisites](#prerequisites)
5. [Installation](#installation)
6. [Database Setup (Prisma + PostgreSQL)](#database-setup)
7. [Running the Application](#running-the-application)
8. [API Reference](#api-reference)
9. [Testing](#testing)
10. [Environment Variables](#environment-variables)

---

## Architecture

```
monorepo/
├── packages/
│   ├── shared/       # Shared TypeScript types (Message, SendMessageRequest, …)
│   ├── backend/      # Express API + Prisma ORM
│   └── frontend/     # React 19 SPA (Vite + TailwindCSS + Redux Toolkit)
```

**Communication flow:**

```
Browser (React) → POST /api/messages → Express → keyword detection → PostgreSQL → Response
```

The backend stores every message (user + bot) in PostgreSQL via Prisma and loads keyword rules from the database (seeded on first run). The frontend fetches session history on mount and appends new messages optimistically through Redux Toolkit.

---

## Tech Stack

### Backend
| Library | Version | Purpose |
|---------|---------|---------|
| Node.js | ≥ 18 | Runtime |
| Express | 4.x | HTTP framework |
| TypeScript | 5.x | Type safety |
| Prisma | 5.x | ORM |
| PostgreSQL | 14+ | Database |
| uuid | 10.x | ID generation |
| ts-node-dev | 2.x | Dev hot-reload |

### Frontend
| Library | Version | Purpose |
|---------|---------|---------|
| React | 19.x | UI framework |
| TypeScript | 5.x | Type safety |
| Vite | 5.x | Build tool / dev server |
| TailwindCSS | 3.x | Utility-first CSS |
| Redux Toolkit | 2.x | State management |
| React-Redux | 9.x | React bindings |
| Axios | 1.x | HTTP client |

### Testing
| Library | Purpose |
|---------|---------|
| Jest | Unit/integration test runner |
| ts-jest | TypeScript transformer for Jest |
| @testing-library/react | Component testing utilities |
| @testing-library/jest-dom | DOM matchers |
| @testing-library/user-event | User interaction simulation |
| Supertest | HTTP integration tests |
| Cypress | End-to-end tests |

---

## Project Structure

```
.
├── package.json                  # Root workspace config
├── tsconfig.base.json            # Shared TypeScript base config
├── packages/
│   ├── shared/
│   │   ├── src/
│   │   │   └── index.ts          # Shared types (Message, SendMessageRequest, …)
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── backend/
│   │   ├── prisma/
│   │   │   ├── schema.prisma     # Database schema (Message, KeywordRule)
│   │   │   └── seed.ts           # Default keyword-response pairs
│   │   ├── src/
│   │   │   ├── app.ts            # Express app (CORS, routes, error handler)
│   │   │   ├── index.ts          # Server entry point
│   │   │   ├── config/
│   │   │   │   └── prisma.ts     # Prisma client singleton
│   │   │   ├── controllers/
│   │   │   │   └── message.controller.ts
│   │   │   ├── middleware/
│   │   │   │   └── errorHandler.ts
│   │   │   ├── routes/
│   │   │   │   └── message.routes.ts
│   │   │   ├── services/
│   │   │   │   ├── keyword.service.ts   # Keyword detection logic
│   │   │   │   └── message.service.ts   # Message persistence
│   │   │   └── __tests__/
│   │   │       ├── keyword.service.test.ts
│   │   │       └── message.routes.test.ts
│   │   ├── .env.example
│   │   ├── jest.config.js
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── frontend/
│       ├── cypress/
│       │   ├── e2e/
│       │   │   └── chat.cy.ts    # End-to-end test suite
│       │   ├── support/
│       │   │   ├── commands.ts   # Custom Cypress commands
│       │   │   └── e2e.ts
│       │   └── fixtures/
│       ├── src/
│       │   ├── components/Chat/
│       │   │   ├── ChatPage.tsx       # Root chat layout
│       │   │   ├── ChatHeader.tsx     # Header with bot info + clear button
│       │   │   ├── MessageList.tsx    # Scrollable message history
│       │   │   ├── MessageBubble.tsx  # Individual message bubble
│       │   │   ├── MessageInput.tsx   # Textarea + send button
│       │   │   ├── TypingIndicator.tsx
│       │   │   └── ErrorBanner.tsx
│       │   ├── hooks/
│       │   │   └── useAppDispatch.ts  # Typed Redux hooks
│       │   ├── services/
│       │   │   └── chatApi.ts         # Axios API client
│       │   ├── store/
│       │   │   ├── index.ts           # Redux store
│       │   │   └── chatSlice.ts       # Chat state slice + thunks
│       │   ├── __tests__/
│       │   │   ├── chatSlice.test.ts
│       │   │   ├── MessageBubble.test.tsx
│       │   │   ├── MessageInput.test.tsx
│       │   │   └── ErrorBanner.test.tsx
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   ├── index.css
│       │   └── setupTests.ts
│       ├── cypress.config.ts
│       ├── jest.config.js
│       ├── package.json
│       ├── tailwind.config.js
│       ├── tsconfig.json
│       └── vite.config.ts
```

---

## Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x (workspaces support)
- **PostgreSQL** ≥ 14 running locally (or via Docker)

### Quick PostgreSQL with Docker

```bash
docker run -d \
  --name mini-chat-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=chatbot_db \
  -p 5432:5432 \
  postgres:16-alpine

  ```

  ```
  OR

  **You can install PostgreSQL and use other libraries, for example: **dbeaver**
```

---

## Installation

**1. Clone and install all workspace dependencies from the repo root:**

```bash
npm install
```

This installs dependencies for all three packages (`shared`, `backend`, `frontend`) in a single command.

---

## Database Setup

### 1. Create the environment file

```bash
cp packages/backend/.env.example packages/backend/.env
```

Edit `packages/backend/.env` with your database credentials:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/chatbot_db"
PORT=3001
FRONTEND_URL="http://localhost:5173"
```

### 2. Generate the Prisma client

```bash
npm run db:generate --workspace=packages/backend
```

### 3. Run migrations (creates the tables)

```bash
npm run db:migrate --workspace=packages/backend
```

When prompted, give the migration a name (e.g., `init`).

### 4. Seed the keyword rules

```bash
npm run db:seed --workspace=packages/backend
```

This inserts 6 default keyword-response rules into the `keyword_rules` table:

| Keywords | Response |
|----------|---------|
| hello, hi, hey, greetings | Hello! How can I assist you today? |
| price, cost, pricing, plan, subscription | Our pricing starts at $9.99/month… |
| help, support, assist, issue, problem | I'm here to help… |
| features, services, offer, capabilities | We offer cloud storage, real-time sync… |
| bye, goodbye, see you, ciao | Goodbye! Feel free to come back anytime… |
| contact, email, phone, reach | You can reach us at support@minichat.io… |

### Optional: Open Prisma Studio

```bash
npm run db:studio --workspace=packages/backend
```

---

## Running the Application

### Development (both frontend + backend with hot reload)

```bash
npm run dev
```

- Backend API: [http://localhost:3001](http://localhost:3001)
- Frontend: [http://localhost:5173](http://localhost:5173)

The Vite dev server proxies `/api` requests to the backend, so no CORS issues during development.

### Run backend only

```bash
npm run dev --workspace=packages/backend
```

### Run frontend only

```bash
npm run dev --workspace=packages/frontend
```

---

## API Reference

### Health check

```
GET /health
```

Response:
```json
{ "status": "ok", "timestamp": "2026-05-06T10:00:00.000Z" }
```

---

### Send a message

```
POST /api/messages
Content-Type: application/json
```

Request body:
```json
{
  "content": "What is the price?",
  "sessionId": "550e8400-e29b-41d4-a716-446655440000"
}
```

Response `201`:
```json
{
  "userMessage": {
    "id": "uuid",
    "content": "What is the price?",
    "role": "user",
    "sessionId": "...",
    "createdAt": "2026-05-06T10:00:00.000Z"
  },
  "botMessage": {
    "id": "uuid",
    "content": "Our pricing starts at $9.99/month...",
    "role": "bot",
    "sessionId": "...",
    "createdAt": "2026-05-06T10:00:00.001Z"
  }
}
```

Validation errors return `400` with `{ "message": "..." }`.

---

### Get session messages

```
GET /api/messages/:sessionId
```

Response `200`:
```json
{
  "messages": [
    { "id": "...", "content": "hi", "role": "user", "sessionId": "...", "createdAt": "..." },
    { "id": "...", "content": "Hello! How can I assist?", "role": "bot", "sessionId": "...", "createdAt": "..." }
  ]
}
```

---

## Testing

### Backend unit + integration tests

```bash
npm run test --workspace=packages/backend
```

Tests cover:
- **`keyword.service.test.ts`** — keyword matching (case-insensitive, fallback, first-match)
- **`message.routes.test.ts`** — API endpoint validation (400 errors, 201 success, health check)

### Frontend unit + integration tests (Jest + RTL)

```bash
npm run test --workspace=packages/frontend
```

Tests cover:
- **`chatSlice.test.ts`** — Redux thunks (sendMessage, fetchMessages), reducers (clearError, clearMessages)
- **`MessageBubble.test.tsx`** — renders user/bot message with correct test IDs
- **`MessageInput.test.tsx`** — disabled state, input clearing, send on click
- **`ErrorBanner.test.tsx`** — shows/hides error, dismiss button

### Run all tests (backend + frontend)

```bash
npm test
```

### E2E tests (Cypress)

> Requires both dev servers running (`npm run dev`)

Open interactive runner:
```bash
npm run test:e2e:open --workspace=packages/frontend
```

Run headless:
```bash
npm run test:e2e --workspace=packages/frontend
```

E2E test scenarios:
- Chat header displays correctly
- Empty state placeholder
- Send button disabled on empty input
- Sends message → displays user + bot bubbles
- Shows typing indicator during request
- Shows error banner on API failure
- Dismisses error banner
- Clear conversation button
- Input cleared after send

### Coverage report

```bash
npm run test:coverage --workspace=packages/backend
npm run test:coverage --workspace=packages/frontend
```

---

## Environment Variables

### Backend (`packages/backend/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | — | PostgreSQL connection string |
| `PORT` | `3001` | HTTP server port |
| `FRONTEND_URL` | `http://localhost:5173` | Allowed CORS origin(s), comma-separated for multiple |

### Frontend (optional `packages/frontend/.env.local`)

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `/api` | API base URL (overrides Vite proxy) |

---

## Deployment (Vercel + Render)

The repo ships with two config files:

- `render.yaml` — provisions a free PostgreSQL database + backend Web Service on Render
- `vercel.json` — builds the React frontend on Vercel

### 1. Deploy the backend on Render

1. Push the repo to GitHub.
2. Go to [render.com](https://render.com) → **New** → **Blueprint** → connect the GitHub repo.
3. Render detects `render.yaml` and creates:
   - `minichat-db` (PostgreSQL, free plan)
   - `minichat-backend` (Node web service, free plan)
4. On the first deploy, leave `FRONTEND_URL` empty (or set `*` temporarily). Render will run:
   - `npm install` → build shared + backend + `prisma generate`
   - `prisma migrate deploy` → seed → `node dist/index.js`
5. Note the public URL (e.g. `https://minichat-backend.onrender.com`).

### 2. Deploy the frontend on Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New** → **Project** → import the GitHub repo.
2. Vercel auto-detects `vercel.json`. Keep the defaults.
3. Add an environment variable:
   - `VITE_API_URL` = `https://<your-render-backend>.onrender.com/api`
4. Deploy. Note the public URL (e.g. `https://minichat.vercel.app`).

### 3. Wire CORS

Back on Render → `minichat-backend` → **Environment**:

- Set `FRONTEND_URL` = `https://<your-vercel-app>.vercel.app`
  (comma-separated if you have preview URLs, e.g. `https://minichat.vercel.app,https://minichat-git-main.vercel.app`)
- Trigger a manual redeploy.

### Notes

- Render's free PostgreSQL is wiped after 30 days of inactivity — fine for a demo.
- Render's free web service sleeps after 15 min of inactivity (cold start ~30 s on first request).
- The seed script is idempotent: it only inserts default rules when the table is empty.
