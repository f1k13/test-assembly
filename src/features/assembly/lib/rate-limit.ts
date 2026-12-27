const WINDOW_MS = 60_000
const MAX_REQUESTS_PER_WINDOW = 10
const requestLog = new Map<string, number[]>()
let lastCleanup = 0

export function getClientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "anonymous"
}

export function isRateLimited(key: string) {
  const now = Date.now()
  if (now - lastCleanup >= WINDOW_MS) {
    for (const [client, times] of requestLog) {
      if (now - times[times.length - 1] >= WINDOW_MS) requestLog.delete(client)
    }
    lastCleanup = now
  }
  const recent = (requestLog.get(key) || []).filter((time) => now - time < WINDOW_MS)

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLog.set(key, recent)
    return true
  }

  recent.push(now)
  requestLog.set(key, recent)
  return false
}
