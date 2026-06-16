import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateJson } from "@/lib/ai";
import { prisma } from "@/lib/prisma";
import { quizSchema } from "@/lib/validators";

type QuizResult = {
  questions: {
    question: string;
    choices: string[];
    answerIndex: number;
    explanation: string;
  }[];
};

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = quizSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid quiz request." }, { status: 400 });

  const result = await generateJson<QuizResult>({
    feature: "quiz",
    userId: session.user.id,
    prompt: `Topic: ${parsed.data.topic}\nQuestion count: ${parsed.data.questionCount}\nNotes: ${parsed.data.sourceText || "None"}`,
    schemaHint:
      'Return JSON with shape {"questions":[{"question":"...","choices":["A","B","C","D"],"answerIndex":0,"explanation":"..."}]}. Use exactly four choices per question.'
  });

  const saved = await prisma.quiz.create({
    data: {
      userId: session.user.id,
      topic: parsed.data.topic,
      sourceText: parsed.data.sourceText,
      questions: result.questions
    }
  });

  return NextResponse.json({ id: saved.id, ...result });
}
