"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { useMemo } from "react"
import { useForm, useWatch } from "react-hook-form"
import { toast } from "sonner"

import {
  summarizeRequestSchema,
  type SummarizeRequest,
} from "@/entities/meeting/model/schema"

import { summarizeTranscript } from "../api/summarize"
import { resultToMarkdown } from "../lib/markdown"

export function useAssembly() {
  const form = useForm<SummarizeRequest>({
    resolver: zodResolver(summarizeRequestSchema),
    defaultValues: { transcript: "" },
    mode: "onSubmit",
  })
  const transcript = useWatch({
    control: form.control,
    name: "transcript",
    defaultValue: "",
  })
  const mutation = useMutation({
    mutationFn: summarizeTranscript,
    networkMode: "always",
    gcTime: 0,
  })
  const result = mutation.data ?? null
  const changed = transcript !== mutation.variables
  const status = {
    idle: "Ожидание",
    pending: "Обработка",
    success: changed ? "Текст изменён" : "Готово",
    error: changed ? "Ожидание" : "Ошибка",
  }[mutation.status]
  const currentMarkdown = useMemo(() => (result ? resultToMarkdown(result) : ""), [result])
  const submit = form.handleSubmit(({ transcript }) => {
    if (!mutation.isPending) mutation.mutate(transcript)
  })

  async function copyResult() {
    if (!currentMarkdown) return
    try {
      await navigator.clipboard.writeText(currentMarkdown)
      toast.success("Итоги скопированы")
    } catch {
      toast.error("Не удалось скопировать. Скачайте итоги в Markdown.")
    }
  }

  function downloadMarkdown() {
    if (!currentMarkdown) return
    const blob = new Blob([currentMarkdown], { type: "text/markdown;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "assembly-summary.md"
    link.click()
    URL.revokeObjectURL(url)
  }

  return {
    transcript,
    transcriptRegistration: form.register("transcript"),
    result,
    status,
    isPending: mutation.isPending,
    requestError: changed ? undefined : mutation.error?.message,
    errorMessage: form.formState.errors.transcript?.message,
    submit,
    copyResult,
    downloadMarkdown,
  }
}

export type AssemblyViewModel = ReturnType<typeof useAssembly>
