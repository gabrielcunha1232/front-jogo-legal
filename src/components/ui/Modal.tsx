import type { ReactNode } from 'react'

export function Modal({ children, aoFechar }: { children: ReactNode; aoFechar?: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4"
      onClick={aoFechar}
      role="dialog"
      aria-modal="true"
    >
      <div className="animate-pop w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}
