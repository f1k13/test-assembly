export const UNKNOWN_DEADLINE = "неизвестно"

export function formatDeadline(deadline: string | null) {
  return deadline ?? UNKNOWN_DEADLINE
}
