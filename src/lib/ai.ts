import OpenAI from "openai";
import { prisma } from "@/lib/prisma";

const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

export function getOpenAI() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function generateJson<T>({
  feature,
  userId,
  prompt,
  schemaHint
}: {
  feature: string;
  userId?: string;
  prompt: string;
  schemaHint: string;
}) {
  const openai = getOpenAI();

  try {
    const completion = await openai.chat.completions.create({
      model,
      temperature: 0.45,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are Homework Helper, a careful study coach for students. Return valid JSON only. Be accurate, age-appropriate, and explain reasoning without encouraging cheating."
        },
        {
          role: "user",
          content: `${schemaHint}\n\nStudent request:\n${prompt}`
        }
      ]
    });

    const content = completion.choices[0]?.message.content || "{}";
    const parsed = JSON.parse(content) as T;

    await prisma.aiRequest.create({
      data: {
        userId,
        feature,
        prompt,
        model,
        tokens: completion.usage?.total_tokens,
        success: true
      }
    });

    return parsed;
  } catch (error) {
    await prisma.aiRequest.create({
      data: {
        userId,
        feature,
        prompt,
        model,
        success: false
      }
    });
    throw error;
  }
}
