# 🎓 Student Learning Dashboard

A premium dark-themed student dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Supabase**.

## ✨ Features

- **Premium Dark UI** — Deep `#050816` background with glassmorphism cards
- **Neon Accents** — Blue, purple, and green glow effects on every element
- **Framer Motion Animations** — Stagger loads, hover scales, spring buttons, animated progress bars
- **Supabase Integration** — Real-time data with graceful mock fallback
- **Responsive** — Desktop sidebar, tablet collapse, mobile bottom nav
- **TypeScript** — End-to-end type safety
- **Loading Skeletons** — Shimmer placeholders while data loads

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment (optional — mock data works without Supabase)
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## 🗄️ Database Setup (Supabase)

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run `supabase-schema.sql`
3. Copy your Project URL and Anon Key to `.env.local`

The schema creates:
- `profiles` — User data, streak, progress
- `courses` — Course catalog with progress tracking
- `tasks` — Upcoming assignments with due dates
- `activity` — Recent learning events feed

## 🏗️ Project Structure

```
├── app/
│   ├── globals.css          # Global styles, animations, glass card
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main dashboard page (Server Component)
├── components/
│   ├── dashboard/
│   │   ├── HeroBanner.tsx   # Welcome hero with particles
│   │   ├── ActivityPanel.tsx # Progress + weekly dots
│   │   ├── CourseCards.tsx  # 3 course cards with animated bars
│   │   ├── UpcomingTasks.tsx # Task list with CTAs
│   │   └── RecentActivity.tsx # Activity feed
│   ├── layout/
│   │   └── Sidebar.tsx      # Fixed sidebar with layoutId animation
│   └── ui/
│       ├── Icons.tsx        # React/Next.js/TS SVG icons
│       └── Skeletons.tsx    # Loading skeleton components
├── lib/
│   ├── supabase.ts          # Supabase client + mock data + fetchers
│   └── utils.ts             # cn(), formatTimeAgo(), getDueDateColor()
├── types/
│   └── index.ts             # TypeScript interfaces
├── supabase-schema.sql      # DB schema + seed data
└── .env.example             # Environment variable template
```

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#050816` |
| Surface | `#0a0f24` |
| Neon Blue | `#4f8ef7` |
| Neon Purple | `#8b5cf6` |
| Neon Green | `#22c55e` |
| Border | `rgba(99,102,241,0.15)` |

## 📦 Tech Stack

- **Next.js 15** App Router (Server + Client Components)
- **TypeScript** strict mode
- **Tailwind CSS** v3 with custom tokens
- **Framer Motion** v11 — spring animations, layoutId
- **Supabase** JS v2 — data fetching with RLS
- **Lucide React** — consistent iconography

## 🔧 Scripts

```bash
npm run dev     # Development server (http://localhost:3000)
npm run build   # Production build
npm run start   # Start production server
npm run lint    # ESLint check
```

---

Built with ❤️ — Production-ready internship project quality.
