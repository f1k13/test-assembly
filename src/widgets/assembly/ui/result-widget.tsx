"use client";

import { Check } from "lucide-react";
import type { AssemblyViewModel } from "@/features/assembly/model/use-assembly";
import { cn } from "@/shared/lib/utils";
import { ResultActions } from "@/features/assembly/ui/result-actions";
import { ResultContent } from "@/features/assembly/ui/result-content";

export function ResultWidget({ model }: { model: AssemblyViewModel }) {
  return (
    <section className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-(--assembly-edge) bg-(--assembly-panel) shadow-[0_12px_36px_#0001]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-[17px] sm:p-5 lg:px-6">
        <div className="flex items-center gap-3">
          <span className="hidden size-[34px] place-items-center rounded-lg border border-(--assembly-edge) bg-(--assembly-inset) text-(--assembly-lime) sm:grid">
            <Check size={19} />
          </span>
          <div>
            <h2 className="m-0 font-display text-[17px] font-bold tracking-[-.35px]">
              Итоги встречи
            </h2>
            <div className="mt-[3px] text-xs text-(--assembly-dim)">
              Резюме и задачи
            </div>
          </div>
        </div>
        <span role="status" className={cn(
          "flex items-center gap-2 rounded-md bg-secondary px-2 py-1 font-mono text-[11px] text-secondary-foreground",
          model.requestError && "bg-destructive/10 text-destructive",
          model.status === "Текст изменён" && "bg-muted text-(--assembly-muted)",
        )}>
          <i className="size-1.5 rounded-full bg-current" />
          {model.status}
        </span>
      </div>
      <ResultContent
        result={model.result}
        isPending={model.isPending}
        requestError={model.requestError}
        onRetry={() => model.submit()}
      />
      {model.result && (
        <ResultActions onCopy={model.copyResult} onDownload={model.downloadMarkdown} />
      )}
    </section>
  );
}
