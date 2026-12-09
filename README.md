# Online Exam Platform

A local-first Next.js and Prisma web platform for timed multiple-choice university exam practice, supervisor proctoring controls, and post-exam analytics. It supports structured question banks (JSON import/export), live attempt heartbeats, bilingual UI toggles, and a built-in exam workspace with a draggable calculator and lockdown guard.

## Tech Stack
- **Framework:** Next.js 15 (App Router) & React 19 with TypeScript
- **State & Styling:** Zustand + Tailwind CSS + Lucide icons
- **Database:** Prisma ORM with SQLite (`prisma/schema.prisma`) and seed scripts (`tsx`)

## Getting Started / Usage
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env`, then initialize and seed the local database:
   ```bash
   npm run db:push
   npm run db:seed
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser to access the student exam workspace and admin analytics dashboard.
