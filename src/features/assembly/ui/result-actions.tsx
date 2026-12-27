import { Clipboard, Download } from "lucide-react"

import { Button } from "@/shared/ui/components/ui/button"

type ResultActionsProps = {
  onCopy: () => void
  onDownload: () => void
}

const actionClass = "h-9 gap-2 bg-transparent text-[13px] shadow-none max-[360px]:w-full"

export function ResultActions({ onCopy, onDownload }: ResultActionsProps) {
  return (
    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 px-4 pb-4 sm:px-6 sm:pb-5">
      <Button variant="outline" className={actionClass} onClick={onCopy}>
        <Clipboard /> Копировать всё
      </Button>
      <Button variant="outline" className={actionClass} onClick={onDownload}>
        <Download /> Markdown
      </Button>
    </div>
  )
}
