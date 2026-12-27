import { z } from "zod"

export const MAX_TRANSCRIPT_LENGTH = 20_000

export const summarizeRequestSchema = z.object({
  transcript: z
    .string({ error: "Текст встречи должен быть строкой." })
    .max(MAX_TRANSCRIPT_LENGTH, "Текст не должен превышать 20 000 символов.")
    .refine((value) => value.trim().length > 0, "Введите текст встречи."),
})

const taskDetail = z.string().trim().nullable().transform((value) => {
  if (!value || /^(null|undefined|unknown|n\/a|неизвестно|не указан[ао]?|[—–-])$/i.test(value)) {
    return null
  }
  return value
})

export const taskSchema = z.object({
  description: z.string().trim().min(1),
  assignee: taskDetail,
  deadline: taskDetail,
})

export const summarizeResponseSchema = z.object({
  summary: z.string().trim().min(1),
  tasks: z.array(taskSchema),
})

export type SummarizeRequest = z.infer<typeof summarizeRequestSchema>
export type SummarizeResponse = z.infer<typeof summarizeResponseSchema>
export type Task = z.infer<typeof taskSchema>
