# Homework Helper

A full-stack AI homework assistant for high school students, built with Next.js 15, TypeScript, Tailwind CSS, PostgreSQL, Prisma, NextAuth, and the OpenAI API.

## Features

- Email/password authentication with dashboard, profile, and admin views
- Homework solver with subject selection, direct answers, steps, and key concepts
- Essay generator with school level controls and natural student-style tone
- Quiz generator with multiple choice questions, instant grading, and score tracking
- Flashcard creator, saved decks, and study mode
- PDF notes upload with text extraction for quiz generation
- Dark mode, responsive app shell, and Vercel-ready deployment

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in `DATABASE_URL`, `NEXTAUTH_SECRET`, and `OPENAI_API_KEY`.
3. Create the database tables:
   ```bash
   npm run prisma:migrate
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000`.

## Deployment

1. Create a PostgreSQL database, such as Vercel Postgres, Neon, Supabase, or Railway.
2. Add `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `OPENAI_API_KEY`, and optionally `OPENAI_MODEL` to Vercel environment variables.
3. Run `npx prisma migrate deploy` during deployment, or apply migrations before promoting.
4. Deploy the repository to Vercel. The build command is `npm run build`.

## Admin Access

Users default to the `STUDENT` role. To promote an admin, update the user's `role` to `ADMIN` in the database.
