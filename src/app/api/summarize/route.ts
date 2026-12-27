import { summarizeWithAI } from "@/features/assembly/api/ai"
import { REQUEST_ERRORS } from "@/features/assembly/lib/constants"
import { getClientKey, isRateLimited } from "@/features/assembly/lib/rate-limit"
import { summarizeRequestSchema } from "@/entities/meeting/model/schema"

export async function POST(request: Request) {
  const key = getClientKey(request)

  if (isRateLimited(key)) {
    return Response.json(
      { error: REQUEST_ERRORS.limit },
      { status: 429 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: "Некорректный запрос." }, { status: 400 })
  }

  const parsed = summarizeRequestSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message || "Некорректный запрос." },
      { status: 400 },
    )
  }

  try {
    const result = await summarizeWithAI(parsed.data.transcript)
    return Response.json(result)
  } catch (error) {
    const isTimeout = error instanceof Error && ["TimeoutError", "AbortError"].includes(error.name)
    const message = isTimeout ? REQUEST_ERRORS.timeout : REQUEST_ERRORS.unavailable

    return Response.json({ error: message }, { status: isTimeout ? 504 : 502 })
  }
}
