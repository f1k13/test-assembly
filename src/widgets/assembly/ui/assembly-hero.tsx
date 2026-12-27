export function AssemblyHero() {
  return (
    <section className="mb-6 flex items-end justify-between gap-[30px] sm:mb-8">
      <div>
        <h1 className="m-0 mb-3 font-display text-[39px] font-bold leading-[1.07] tracking-[-.065em] text-(--assembly-fg) sm:text-[clamp(38px,4.1vw,65px)]">
          Встреча закончилась.
          <br /> <span className="text-(--assembly-lime)">Дело за вами.</span>
        </h1>
        <p className="m-0 text-sm text-(--assembly-muted) sm:text-base">Из расшифровки разговора — в резюме и конкретные задачи.</p>
      </div>
      <div className="hidden items-end gap-[6px] pb-2 opacity-85 lg:flex" aria-hidden="true">
        <i className="h-[39px] w-2.5 -skew-x-[22deg] bg-(--assembly-edge-strong)" />
        <i className="h-12 w-2.5 -skew-x-[22deg] bg-(--assembly-edge-strong)" />
        <i className="h-[59px] w-2.5 -skew-x-[22deg] bg-(--assembly-lime)" />
        <i className="h-[70px] w-2.5 -skew-x-[22deg] bg-(--assembly-lime)" />
      </div>
    </section>
  )
}
