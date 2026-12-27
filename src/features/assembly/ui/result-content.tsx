import { ArrowUpRight, CircleAlert, RotateCcw } from "lucide-react";
import type { SummarizeResponse } from "@/entities/meeting/model/schema";
import { Button } from "@/shared/ui/components/ui/button";
import { ResultView } from "./result-view";

function EmptyResult() {
  return (
    <div className="flex min-h-[300px] flex-1 flex-col items-center justify-center gap-3 p-[30px] text-center text-(--assembly-muted)">
      <div className="grid size-[68px] place-items-center rounded-[14px] border border-(--assembly-edge) bg-(--assembly-inset) text-(--assembly-lime)">
        <ArrowUpRight className="size-6" />
      </div>
      <h3 className="m-0 font-display text-[19px] font-bold text-(--assembly-fg)">
        Здесь появятся итоги
      </h3>
      <p className="m-0 max-w-[270px]">
        Вставьте расшифровку встречи и нажмите «Получить итоги».
      </p>
    </div>
  );
}
function LoadingResult() {
  return (
    <div
      className="flex min-h-[300px] flex-1 flex-col items-center justify-center gap-3 p-[30px] text-center text-(--assembly-muted)"
      role="status"
    >
      <div className="size-8 animate-spin rounded-full border-2 border-(--assembly-edge) border-t-(--assembly-lime)" />
      <h3 className="m-0 font-display text-[19px] font-bold text-(--assembly-fg)">
        Извлекаем главное
      </h3>
      <p className="m-0 max-w-[270px]">Анализируем расшифровку встречи.</p>
    </div>
  );
}

function FailedResult({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex min-h-75 flex-1 flex-col items-center justify-center gap-3 px-3 text-center">
      <CircleAlert className="size-8 text-destructive" />
      <h3 className="font-display text-lg font-bold">Не удалось получить итоги</h3>
      <p className="max-w-xs text-sm leading-relaxed text-(--assembly-muted)">{message}</p>
      <Button type="button" variant="outline" className="mt-2 gap-2 bg-transparent" onClick={onRetry}>
        <RotateCcw />
        Повторить попытку
      </Button>
    </div>
  );
}

export function ResultContent({
  result,
  isPending,
  requestError,
  onRetry,
}: {
  result: SummarizeResponse | null;
  isPending: boolean;
  requestError?: string;
  onRetry: () => void;
}) {
  return (
    <div
      className="flex flex-1 flex-col gap-4 p-[18px] sm:gap-5 sm:p-[22px]"
      aria-live="polite"
    >
      {isPending ? (
        <LoadingResult />
      ) : requestError ? (
        <FailedResult message={requestError} onRetry={onRetry} />
      ) : result ? (
        <ResultView result={result} />
      ) : (
        <EmptyResult />
      )}
    </div>
  );
}
