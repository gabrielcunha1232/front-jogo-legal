import type { ReactNode } from 'react'

export function Badge({ children, cor = 'bg-mustard text-ink' }: { children: ReactNode; cor?: string }) {
  return (
    <span className={`inline-block border-2 border-ink px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none ${cor}`}>
      {children}
    </span>
  )
}
