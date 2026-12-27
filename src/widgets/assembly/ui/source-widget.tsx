"use client"

import { FileText } from "lucide-react"
import { type AssemblyViewModel } from "@/features/assembly/model/use-assembly"
import { TranscriptForm } from "@/features/assembly/ui/transcript-form"

export function SourceWidget({ model }: { model: AssemblyViewModel }) {
  return (
    <section className="min-w-0 self-start overflow-hidden rounded-[14px] border border-border bg-card shadow-[0_12px_36px_#0001]">
      <div className="flex items-center gap-3 border-b border-border p-[17px] sm:p-5 lg:px-6">
        <span className="hidden size-[34px] place-items-center rounded-lg border border-border bg-muted text-primary sm:grid">
          <FileText size={19} />
        </span>
        <div>
          <h2 className="font-display text-[17px] font-bold tracking-[-.35px]">Расшифровка</h2>
          <div className="mt-[3px] text-xs text-muted-foreground">Текст встречи</div>
        </div>
      </div>
      <TranscriptForm
        transcript={model.transcript}
        registration={model.transcriptRegistration}
        errorMessage={model.errorMessage}
        isPending={model.isPending}
        onSubmit={model.submit}
      />
    </section>
  )
}
