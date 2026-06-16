import { z } from "zod";

export const subjectSchema = z.enum([
  "MATH",
  "SCIENCE",
  "CHEMISTRY",
  "PHYSICS",
  "HISTORY",
  "ENGLISH",
  "GEOGRAPHY"
]);

export const difficultySchema = z.enum(["MIDDLE_SCHOOL", "HIGH_SCHOOL", "COLLEGE"]);

export const homeworkSchema = z.object({
  question: z.string().min(8).max(6000),
  subject: subjectSchema
});

export const essaySchema = z.object({
  prompt: z.string().min(8).max(6000),
  title: z.string().min(2).max(120).optional(),
  difficulty: difficultySchema,
  naturalTone: z.boolean().default(true)
});

export const quizSchema = z.object({
  topic: z.string().min(2).max(160),
  sourceText: z.string().max(12000).optional(),
  questionCount: z.number().int().min(3).max(12).default(5)
});

export const flashcardSchema = z.object({
  deckTitle: z.string().min(2).max(120),
  notes: z.string().min(10).max(12000)
});
