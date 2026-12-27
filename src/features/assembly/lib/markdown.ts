import type { SummarizeResponse } from "@/entities/meeting/model/schema"

import { formatDeadline } from "./deadline"

export function resultToMarkdown(result: SummarizeResponse) {
  const tasks = result.tasks.length
    ? result.tasks
        .map(
          (task) =>
            `- ${task.description}${task.assignee ? ` — ${task.assignee}` : ""}; срок: ${formatDeadline(task.deadline)}`,
        )
        .join("\n")
    : "На встрече не обсуждали задачи."

  return `# Резюме встречи\n\n${result.summary}\n\n## Задачи\n\n${tasks}`
}
