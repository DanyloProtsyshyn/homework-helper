import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateJson } from "@/lib/ai";
import { prisma } from "@/lib/prisma";
import { essaySchema } from "@/lib/validators";

type EssayResult = {
  title: string;
  essay: string;
  outline: string[];
};

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = essaySchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid essay request." }, { status: 400 });

  const result = await generateJson<EssayResult>({
    feature: "essay",
    userId: session.user.id,
    prompt: `Difficulty: ${parsed.data.difficulty}\nNatural tone: ${parsed.data.naturalTone}\nPrompt: ${parsed.data.prompt}`,
    schemaHint:
      'Return JSON with shape {"title":"essay title","essay":"complete essay text","outline":["main point"]}. Keep it useful for drafting and studying.'
  });

  const saved = await prisma.essay.create({
    data: {
      userId: session.user.id,
      title: parsed.data.title || result.title,
      prompt: parsed.data.prompt,
      difficulty: parsed.data.difficulty,
      naturalTone: parsed.data.naturalTone,
      content: result.essay
    }
  });

  return NextResponse.json({ id: saved.id, ...result });
}
