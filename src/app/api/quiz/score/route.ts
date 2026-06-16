import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const scoreSchema = z.object({
  quizId: z.string(),
  score: z.number().int().min(0),
  total: z.number().int().min(1)
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = scoreSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid score." }, { status: 400 });

  await prisma.quiz.update({
    where: { id: parsed.data.quizId, userId: session.user.id },
    data: { score: parsed.data.score, total: parsed.data.total }
  });

  await prisma.studySession.create({
    data: {
      userId: session.user.id,
      quizId: parsed.data.quizId,
      activity: "quiz",
      score: parsed.data.score,
      total: parsed.data.total
    }
  });

  return NextResponse.json({ ok: true });
}
