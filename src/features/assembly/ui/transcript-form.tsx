"use client"

import { ArrowUpRight, Info } from "lucide-react"
import type { FormEvent } from "react"
import type { UseFormRegisterReturn } from "react-hook-form"
import type { SummarizeRequest } from "@/entities/meeting/model/schema"
import { cn } from "@/shared/lib/utils"
import { Button } from "@/shared/ui/components/ui/button"
import { Textarea } from "@/shared/ui/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/components/ui/tooltip"
import { MAX_TRANSCRIPT_LENGTH } from "@/entities/meeting/model/schema"
import { ASSEMBLY_HINTS } from "../lib/constants"

type TranscriptFormProps = {
  transcript: string
  registration: UseFormRegisterReturn<keyof SummarizeRequest>
  errorMessage?: string
  isPending: boolean
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function TranscriptForm({
  transcript,
  registration,
  errorMessage,
  isPending,
  onSubmit,
}: TranscriptFormProps) {
  return (
    <form className="flex flex-col gap-4 p-[18px] sm:p-5 lg:px-6 lg:pb-6" onSubmit={onSubmit}>
      <div
        className={cn(
          "rounded-[9px] border bg-muted transition-[border-color,box-shadow] has-[textarea:focus]:ring-2",
          errorMessage
            ? "border-destructive ring-destructive/20"
            : "border-border ring-ring/20 has-[textarea:focus]:border-ring",
        )}
      >
        <div className="flex items-center justify-between border-b border-(--assembly-edge) px-[15px] py-2.5 font-mono text-[11px] uppercase tracking-[.06em] text-(--assembly-dim)">
          <span className="flex items-center gap-2">
            <label htmlFor="transcript">Исходный текст</label>
            <Tooltip>
              <TooltipTrigger render={<button type="button" className="cursor-pointer text-muted-foreground transition-colors hover:text-primary" aria-label="Информация об обработке" />}>
                <Info size={13} />
              </TooltipTrigger>
              <TooltipContent>{ASSEMBLY_HINTS.privacy}</TooltipContent>
            </Tooltip>
          </span>
          <span>RU</span>
        </div>
        <Textarea
          id="transcript"
          spellCheck={false}
          placeholder="Вставьте расшифровку встречи…"
          aria-invalid={Boolean(errorMessage)}
          aria-describedby={errorMessage ? "transcript-error" : undefined}
          {...registration}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || !(event.ctrlKey || event.metaKey) || event.nativeEvent.isComposing) return
            event.preventDefault()
            if (!isPending && !event.repeat) event.currentTarget.form?.requestSubmit()
          }}
          className={cn(
            "block h-56 min-h-40 resize-y overflow-y-auto rounded-none border-0 bg-transparent px-4 pt-4 pb-2 text-[15px] leading-[1.85] text-foreground shadow-none placeholder:text-muted-foreground focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent lg:h-[clamp(17rem,34dvh,26rem)]",
            "scheme-dark scrollbar-thin scrollbar-track-transparent scrollbar-thumb-muted-foreground/60 hover:scrollbar-thumb-muted-foreground",
          )}
        />
        <div className={cn("px-4 py-2.5 text-right font-mono text-[11px] text-muted-foreground", transcript.length > MAX_TRANSCRIPT_LENGTH && "text-destructive")}>
          {transcript.length.toLocaleString("ru-RU")} / {MAX_TRANSCRIPT_LENGTH.toLocaleString("ru-RU")}
        </div>
      </div>
      {errorMessage && (
        <div id="transcript-error" className="-mt-2 text-xs text-destructive" role="alert">
          {errorMessage}
        </div>
      )}
      <div className="flex items-center justify-end gap-2">
        <span className="hidden text-xs text-(--assembly-dim) lg:inline">
          <span className="rounded border border-(--assembly-edge) px-1.5 py-0.5 font-mono text-[10px]">
            Ctrl / ⌘ + Enter
          </span>
        </span>
        <Button
          className="ml-auto h-11 rounded-lg bg-(--assembly-button) px-5 font-display text-[15px] font-bold tracking-[-0.01em] text-(--assembly-button-text) shadow-[0_3px_0_#0001] hover:bg-(--assembly-button) hover:brightness-105"
          type="submit"
          aria-keyshortcuts="Control+Enter Meta+Enter"
          disabled={isPending}
        >
          {isPending ? "Обрабатываем…" : "Получить итоги"}
          <ArrowUpRight className="ml-5 size-5" />
        </Button>
      </div>
    </form>
  )
}
