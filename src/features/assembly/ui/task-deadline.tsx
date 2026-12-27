import type { Task } from "@/entities/meeting/model/schema"
import { cn } from "@/shared/lib/utils"

import { formatDeadline, UNKNOWN_DEADLINE } from "../lib/deadline"

export function TaskDeadline({ deadline }: Pick<Task, "deadline">) {
  const label = formatDeadline(deadline)

  return (
    <span
      className={cn(
        "col-start-2 justify-self-start rounded-[5px] border px-2 py-1 font-mono text-[11px] sm:col-start-3",
        label === UNKNOWN_DEADLINE
          ? "border-border bg-muted text-(--assembly-muted)"
          : "border-transparent bg-secondary text-secondary-foreground",
      )}
    >
      <span className="sr-only">Срок: </span>{label}
    </span>
  )
}
