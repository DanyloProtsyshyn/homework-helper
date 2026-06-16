"use client";

import { Send } from "lucide-react";
import { useState } from "react";

const subjects = ["MATH", "SCIENCE", "CHEMISTRY", "PHYSICS", "HISTORY", "ENGLISH", "GEOGRAPHY"];

type Result = {
  directAnswer: string;
  steps: string[];
  keyConcepts: string[];
};

export function HomeworkTool() {
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(formData: FormData) {
    setLoading(true);
    setError("");
    setResult(null);
    const response = await fetch("/api/homework", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: formData.get("subject"),
        question: formData.get("question")
      })
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(data.error || "Unable to solve that question.");
      return;
    }
    setResult(data);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <form action={submit} className="panel space-y-4">
        <label className="block text-sm font-semibold">
          Subject
          <select className="mt-1" name="subject" defaultValue="MATH">
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject.replace("_", " ")}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold">
          Homework question
          <textarea className="mt-1 min-h-56" name="question" required placeholder="Paste the problem you want help understanding." />
        </label>
        {error ? <p className="rounded-md bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-200">{error}</p> : null}
        <button className="button-primary w-full" disabled={loading}>
          <Send size={17} />
          {loading ? "Solving..." : "Explain answer"}
        </button>
      </form>

      <section className="panel min-h-96">
        {result ? (
          <div className="space-y-5">
            <ResultBlock title="Direct Answer" content={result.directAnswer} />
            <ListBlock title="Step-by-Step" items={result.steps} />
            <ListBlock title="Key Concepts" items={result.keyConcepts} />
          </div>
        ) : (
          <EmptyState title="Ready when you are" text="Ask a question and Homework Helper will break it into a direct answer, steps, and core concepts." />
        )}
      </section>
    </div>
  );
}

function ResultBlock({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <h2 className="font-bold">{title}</h2>
      <p className="mt-2 whitespace-pre-wrap rounded-md bg-zinc-50 p-4 leading-7 dark:bg-zinc-800">{content}</p>
    </div>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-bold">{title}</h2>
      <ol className="mt-2 space-y-2">
        {items.map((item, index) => (
          <li key={`${title}-${index}`} className="rounded-md bg-zinc-50 p-3 text-sm leading-6 dark:bg-zinc-800">
            {index + 1}. {item}
          </li>
        ))}
      </ol>
    </div>
  );
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="grid h-full min-h-80 place-items-center text-center">
      <div>
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500 dark:text-zinc-400">{text}</p>
      </div>
    </div>
  );
}
