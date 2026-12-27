export function AssemblyLogo() {
  return (
    <span className="flex h-[33px] w-[34px] items-center gap-1 pl-1" aria-hidden="true">
      <i className="block h-[26px] w-2 -skew-x-[22deg] bg-(--assembly-lime)" />
      <i className="mb-[3px] block h-[18px] w-2 -skew-x-[22deg] self-end bg-(--assembly-lime)" />
      <i className="mb-[3px] block h-[11px] w-2 -skew-x-[22deg] self-end bg-(--assembly-lime)" />
    </span>
  )
}
