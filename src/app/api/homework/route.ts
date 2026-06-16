import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateJson } from "@/lib/ai";
import { prisma } from "@/lib/prisma";
import { homeworkSchema } from "@/lib/validators";

type HomeworkResult = {
  directAnswer: string;
  steps: string[];
  keyConcepts: string[];
};

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = homeworkSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid homework request." }, { status: 400 });

  const result = await generateJson<HomeworkResult>({
    feature: "homework",
    userId: session.user.id,
    prompt: `Subject: ${parsed.data.subject}\nQuestion: ${parsed.data.question}`,
    schemaHint:
      'Return JSON with shape {"directAnswer":"short answer","steps":["step by step explanation"],"keyConcepts":["concept"]}.'
  });

  const saved = await prisma.homeworkRequest.create({
    data: {
      userId: session.user.id,
      subject: parsed.data.subject,
      question: parsed.data.question,
      answer: result
    }
  });

  return NextResponse.json({ id: saved.id, ...result });
}
