import type { SummarizeResponse } from "@/entities/meeting/model/schema"

import { TaskRow } from "./task-row"

export function ResultView({ result }: { result: SummarizeResponse }) {
  return (
    <>
      <section className="rounded-lg border border-(--assembly-edge) border-l-[3px] border-l-(--assembly-lime) bg-(--assembly-inset) p-[18px]">
        <h3 className="m-0 font-display text-[15px] font-bold tracking-[-.3px]">Краткое резюме</h3>
        <p className="mt-2.5 text-base leading-[1.75] wrap-anywhere">{result.summary}</p>
      </section>
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-[15px] font-bold tracking-[-.3px]">Задачи</h3>
          <span className="font-mono text-xs text-(--assembly-muted)">{result.tasks.length}</span>
        </div>
        {result.tasks.length ? (
          <ol className="divide-y overflow-hidden rounded-[9px] border border-border">
            {result.tasks.map((task, index) => (
              <TaskRow key={index} task={task} number={index + 1} />
            ))}
          </ol>
        ) : (
          <div className="rounded-[9px] border border-dashed border-(--assembly-edge-strong) p-6 text-center text-sm text-(--assembly-muted)">На встрече не обсуждали задачи.</div>
        )}
      </section>
    </>
  )
}
