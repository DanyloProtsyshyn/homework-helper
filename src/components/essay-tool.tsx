"use client";

import { Download, PenLine } from "lucide-react";
import { useState } from "react";

type EssayResult = {
  title: string;
  essay: string;
  outline: string[];
};

export function EssayTool() {
  const [result, setResult] = useState<EssayResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(formData: FormData) {
    setLoading(true);
    setError("");
    const response = await fetch("/api/essay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: formData.get("title"),
        prompt: formData.get("prompt"),
        difficulty: formData.get("difficulty"),
        naturalTone: formData.get("naturalTone") === "on"
      })
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(data.error || "Unable to generate essay.");
      return;
    }
    setResult(data);
  }

  async function exportPdf() {
    if (!result) return;
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(result.title, 14, 18);
    doc.setFontSize(11);
    doc.text(doc.splitTextToSize(result.essay, 180), 14, 30);
    doc.save(`${result.title.replaceAll(" ", "-").toLowerCase()}.pdf`);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <form action={submit} className="panel space-y-4">
        <label className="block text-sm font-semibold">
          Title
          <input className="mt-1" name="title" placeholder="Optional title" />
        </label>
        <label className="block text-sm font-semibold">
          Difficulty
          <select className="mt-1" name="difficulty" defaultValue="HIGH_SCHOOL">
            <option value="MIDDLE_SCHOOL">Middle School</option>
            <option value="HIGH_SCHOOL">High School</option>
            <option value="COLLEGE">College</option>
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input className="h-4 w-4" name="naturalTone" type="checkbox" defaultChecked />
          Natural student-written tone
        </label>
        <label className="block text-sm font-semibold">
          Prompt
          <textarea className="mt-1 min-h-52" name="prompt" required placeholder="Describe the essay topic, thesis, or source material." />
        </label>
        {error ? <p className="rounded-md bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-200">{error}</p> : null}
        <button className="button-primary w-full" disabled={loading}>
          <PenLine size={17} />
          {loading ? "Writing..." : "Generate essay"}
        </button>
      </form>

      <section className="panel min-h-96">
        {result ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">{result.title}</h2>
              <button className="button-secondary" onClick={exportPdf}>
                <Download size={17} />
                PDF
              </button>
            </div>
            <p className="whitespace-pre-wrap leading-8">{result.essay}</p>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <h3 className="font-bold">Outline</h3>
              <ul className="mt-2 space-y-1 text-sm">
                {result.outline.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <p className="grid min-h-80 place-items-center text-center text-sm text-zinc-500 dark:text-zinc-400">Your essay draft will appear here.</p>
        )}
      </section>
    </div>
  );
}
