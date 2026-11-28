import type { ReactNode } from 'react'

/** Janela retrô: barra de título chapada + corpo em papel. */
export function Panel({
  titulo, cor = 'bg-ink text-paper', acoes, children, className = '',
}: {
  titulo: ReactNode
  cor?: string
  acoes?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`retro-box bg-paper flex flex-col ${className}`}>
      <header className={`flex items-center justify-between gap-2 border-b-3 border-ink px-3 py-1.5 ${cor}`}>
        <h2 className="font-display text-sm uppercase tracking-wider">{titulo}</h2>
        {acoes}
      </header>
      <div className="p-4 flex-1">{children}</div>
    </section>
  )
}
