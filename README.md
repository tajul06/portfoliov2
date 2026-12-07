# Personal Portfolio & CMS

A full-stack personal portfolio, digital notebook, and admin CMS built with **Next.js 14 (App Router)**, **TypeScript**, **Prisma**, **PostgreSQL**, **Supabase**, and **Tailwind CSS**.

## Features

- **Public Portfolio**
  - **Home (`/`)** — Profile overview, highlights, and navigation.
  - **Projects (`/projects`, `/projects/[slug]`)** — Project showcase with architecture flows, overviews, challenges, tags, links, and video/image media.
  - **Experience (`/experience`)** & **Skills (`/skills`)** — Work history and categorized technical skills.
  - **Notebook (`/notebook`, `/notebook/[slug]`)** — Markdown-powered articles and technical notes (`react-markdown` + `remark-gfm`).
  - **Beyond (`/beyond`)** — Personal interests including **Hobbies (`/hobbies`)**, **Anime (`/anime`)**, **Books (`/books`)**, and **Photos (`/photos`)**.
  - **Contact (`/contact`)** — Contact details and social links.
  - **AI Chat Assistant (`/api/chat`)** — Gemini-powered portfolio assistant (`@google/generative-ai`) with configurable daily spend limit.
  - **Dark / Light Theme** — System-aware theme switching via `next-themes`.

- **Admin CMS (`/haunted`)**
  - Authenticated via **Supabase Auth** and gated by an admin email allowlist (`ADMIN_EMAIL`).
  - Manage Profile, Projects, Experience, Skills, Notebook articles, Hobbies, Anime, Books, Photos, Security, and AI-tailored CVs (`/haunted/cv`).

## Tech Stack

- **Framework:** Next.js `14.2.5` (App Router), React `18`, TypeScript `5`
- **Styling & UI:** Tailwind CSS, Framer Motion, Lucide React, `next-themes`
- **Database & ORM:** PostgreSQL with Prisma (`@prisma/client`)
- **Auth & Storage:** Supabase (`@supabase/ssr`, `@supabase/supabase-js`)
- **AI:** Google Gemini (`@google/generative-ai`), Anthropic (for CV generation)
- **Hosting & Monitoring:** Vercel (`vercel.json` cron & region config), `@vercel/speed-insights`

## Project Structure

```text
├── prisma/
│   ├── schema.prisma      # Database models (Profile, Project, Experience, Skill, Article, etc.)
│   ├── migrations/        # Prisma migrations
│   └── seed.ts            # Database seed script
├── public/                # Static assets
├── src/
│   ├── app/               # Next.js App Router pages, API routes, and /haunted CMS
│   ├── components/        # Shared UI components (navbar, footer, AI chat, markdown/video, etc.)
│   ├── lib/               # Database client, auth helpers, Supabase clients, constants
│   └── types/             # TypeScript declarations
├── tests/                 # Node test runner tests (*.test.mjs)
├── .env.example           # Environment variable template
└── vercel.json            # Vercel region (icn1) and /api/keep-alive cron
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` (or `.env.local`) and fill in your credentials:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `DIRECT_URL` | Direct PostgreSQL connection string (used by Prisma) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key |
| `GOOGLE_API_KEY` | Google Gemini API key for `/api/chat` |
| `NEXT_PUBLIC_CHATBOT_ENABLED` | Enable/disable the AI chat widget (`"true"` / `"false"`) |
| `CHATBOT_DAILY_LIMIT_USD` | Daily cost cap for the AI chatbot |
| `ANTHROPIC_API_KEY` | Anthropic API key for the AI CV generator |
| `ADMIN_EMAIL` | Server-side admin email allowlist for `/haunted` |
| `NEXT_PUBLIC_ADMIN_EMAIL` | Client-side admin email reference |

### 3. Set up the database

```bash
npx prisma generate
npx prisma migrate deploy
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Generate Prisma client and build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint (`next lint`) |
| `npm test` | Run tests via `node --test tests/*.test.mjs` |

## Deployment

Configured for **Vercel** via [vercel.json](vercel.json) with region `icn1` and a daily cron job hitting `/api/keep-alive` (`0 0 * * *`).
