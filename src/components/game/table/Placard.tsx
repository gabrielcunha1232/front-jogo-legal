import type { CSSProperties } from 'react'

/**
 * Plaquinha de cargo. Fica sempre montada e só muda de posição:
 * a transição de left/top faz ela DESLIZAR até a próxima cadeira.
 * `curto` é o texto no celular.
 */
export function Placard({
  texto, curto, cor, posicao, visivel, tracejada,
}: {
  texto: string
  curto: string
  cor: string
  posicao: CSSProperties
  visivel: boolean
  tracejada?: boolean
}) {
  return (
    <div
      aria-hidden={!visivel}
      title={texto}
      className={[
        'pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap px-1 py-0.5 sm:px-1.5',
        'font-display text-[8px] tracking-wider shadow-hard-sm sm:text-[11px]',
        'transition-[left,top,opacity] duration-700 [transition-timing-function:steps(10)]',
        tracejada ? 'border-2 border-dashed border-ink' : 'border-2 border-ink',
        cor,
        visivel ? 'opacity-100' : 'opacity-0',
      ].join(' ')}
      style={posicao}
    >
      <span className="sm:hidden">{curto}</span>
      <span className="hidden sm:inline">{texto}</span>
    </div>
  )
}
