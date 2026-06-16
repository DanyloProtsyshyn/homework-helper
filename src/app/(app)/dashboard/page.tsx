import { Brain, FileText, GraduationCap, Layers } from "lucide-react";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StatCard } from "@/components/stat-card";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user.id || "";

  const [homeworkCount, essayCount, quizCount, flashcardCount, recentHomework, recentQuizzes, recentFlashcards] = await Promise.all([
    prisma.homeworkRequest.count({ where: { userId } }),
    prisma.essay.count({ where: { userId } }),
    prisma.quiz.count({ where: { userId } }),
    prisma.flashcard.count({ where: { userId } }),
    prisma.homeworkRequest.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 4 }),
    prisma.quiz.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 4 }),
    prisma.flashcard.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 4 })
  ]);

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      <div>
        <p className="text-sm font-semibold text-mint">Good to see you, {session?.user.name || "student"}</p>
        <h1 className="mt-1 text-3xl font-bold">Study Dashboard</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Homework solved" value={homeworkCount} icon={Brain} />
        <StatCard label="Essays drafted" value={essayCount} icon={FileText} />
        <StatCard label="Quizzes saved" value={quizCount} icon={GraduationCap} />
        <StatCard label="Flashcard decks" value={flashcardCount} icon={Layers} />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <RecentPanel title="Recent Homework" href="/homework" items={recentHomework.map((item) => `${item.subject}: ${item.question}`)} />
        <RecentPanel title="Saved Quizzes" href="/quiz" items={recentQuizzes.map((item) => `${item.topic} ${item.score !== null ? `(${item.score}/${item.total})` : ""}`)} />
        <RecentPanel title="Flashcards" href="/flashcards" items={recentFlashcards.map((item) => item.deckTitle)} />
      </div>
    </div>
  );
}

function RecentPanel({ title, href, items }: { title: string; href: string; items: string[] }) {
  return (
    <section className="panel">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-bold">{title}</h2>
        <Link className="text-sm font-semibold text-mint" href={href}>
          Open
        </Link>
      </div>
      <div className="space-y-3">
        {items.length ? (
          items.map((item, index) => (
            <p key={`${item}-${index}`} className="line-clamp-2 rounded-md bg-zinc-50 p-3 text-sm dark:bg-zinc-800">
              {item}
            </p>
          ))
        ) : (
          <p className="rounded-md bg-zinc-50 p-3 text-sm text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">Nothing saved yet.</p>
        )}
      </div>
    </section>
  );
}
