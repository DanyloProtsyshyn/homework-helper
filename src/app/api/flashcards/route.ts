import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateJson } from "@/lib/ai";
import { prisma } from "@/lib/prisma";
import { flashcardSchema } from "@/lib/validators";

type FlashcardResult = {
  cards: {
    front: string;
    back: string;
  }[];
};

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = flashcardSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid flashcard request." }, { status: 400 });

  const result = await generateJson<FlashcardResult>({
    feature: "flashcards",
    userId: session.user.id,
    prompt: `Deck title: ${parsed.data.deckTitle}\nNotes:\n${parsed.data.notes}`,
    schemaHint: 'Return JSON with shape {"cards":[{"front":"question or term","back":"answer or definition"}]}.'
  });

  const saved = await prisma.flashcard.create({
    data: {
      userId: session.user.id,
      deckTitle: parsed.data.deckTitle,
      cards: result.cards
    }
  });

  return NextResponse.json({ id: saved.id, ...result });
}
