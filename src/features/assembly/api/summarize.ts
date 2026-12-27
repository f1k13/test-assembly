import { summarizeResponseSchema, type SummarizeResponse } from "@/entities/meeting/model/schema"

import { REQUEST_ERRORS } from "../lib/constants"

export async function summarizeTranscript(transcript: string): Promise<SummarizeResponse> {
  const signal = AbortSignal.timeout(35_000)
  let response: Response
  let data: unknown
  try {
    response = await fetch("/api/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transcript }),
      signal,
    })
    if (response.ok || response.status === 400) data = await response.json()
  } catch (error) {
    if (signal.aborted) throw new Error(REQUEST_ERRORS.timeout)
    throw new Error(error instanceof SyntaxError ? REQUEST_ERRORS.invalid : REQUEST_ERRORS.network)
  }

  if (!response.ok) {
    if (response.status === 429) throw new Error(REQUEST_ERRORS.limit)
    if (response.status === 504) throw new Error(REQUEST_ERRORS.timeout)
    if (data && typeof data === "object" && "error" in data && typeof data.error === "string") {
      throw new Error(data.error)
    }
    throw new Error(REQUEST_ERRORS.unavailable)
  }

  const result = summarizeResponseSchema.safeParse(data)
  if (!result.success) throw new Error(REQUEST_ERRORS.invalid)
  return result.data
}
