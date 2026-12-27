"use client"

import { useAssembly } from "@/features/assembly/model/use-assembly"

import { AssemblyHero } from "./assembly-hero"
import { ResultWidget } from "./result-widget"
import { SourceWidget } from "./source-widget"

export function AssemblyWidget() {
  const model = useAssembly()

  return (
    <>
      <main className="mx-auto w-full max-w-[1450px] px-[15px] pb-6 pt-6 sm:px-6 lg:px-[46px] lg:pt-10 min-[1500px]:pt-[52px]">
        <AssemblyHero />
        <div className="grid items-stretch gap-[14px] lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-[18px] min-[1500px]:gap-[22px]">
          <SourceWidget model={model} />
          <ResultWidget model={model} />
        </div>
      </main>
    </>
  )
}
