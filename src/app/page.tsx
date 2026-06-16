import { ArrowRight, BookOpen, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-mint text-white">
            <BookOpen size={18} />
          </span>
          Homework Helper
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link className="button-secondary" href="/login">
            Login
          </Link>
          <Link className="button-primary" href="/register">
            Start
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-mint/20 bg-mint/10 px-3 py-2 text-sm font-semibold text-mint">
            <Sparkles size={16} />
            AI study workspace for high school
          </div>
          <h1 className="max-w-3xl text-5xl font-black tracking-normal sm:text-6xl">Homework Helper</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
            Solve homework, understand each step, generate essays, build quizzes, and turn notes into flashcards in one focused study dashboard.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="button-primary" href="/register">
              Create account <ArrowRight size={18} />
            </Link>
            <Link className="button-secondary" href="/login">
              Open dashboard
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-soft dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-semibold">Study session</p>
            <span className="rounded-md bg-coral/10 px-2 py-1 text-xs font-bold text-coral">Live AI</span>
          </div>
          {["Explain the quadratic formula step by step", "Generate a Civil War practice quiz", "Create flashcards from biology notes"].map((item) => (
            <div key={item} className="mb-3 flex items-start gap-3 rounded-md bg-zinc-50 p-3 dark:bg-zinc-800">
              <CheckCircle2 className="mt-0.5 text-mint" size={18} />
              <p className="text-sm">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
