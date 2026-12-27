import type { Task } from "@/entities/meeting/model/schema"

import { TaskDeadline } from "./task-deadline"

export function TaskRow({ task, number }: { task: Task; number: number }) {
  return (
    <li className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-2.5 p-3.5 wrap-anywhere sm:grid-cols-[1.5rem_minmax(0,1fr)_fit-content(35%)]">
      <span className="mt-1 font-mono text-[11px] text-muted-foreground" aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>
      <div>
        <p className="text-sm leading-relaxed font-bold">{task.description}</p>
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-(--assembly-muted)">
          {task.assignee && (
            <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground">
              {task.assignee[0]}
            </span>
          )}
          {task.assignee ?? "Ответственный не указан"}
        </div>
      </div>
      <TaskDeadline deadline={task.deadline} />
    </li>
  )
}
