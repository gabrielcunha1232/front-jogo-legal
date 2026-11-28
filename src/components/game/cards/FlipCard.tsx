import type { ReactNode } from 'react'

/**
 * Carta que vira. Começa mostrando o `verso`; com `revelada` gira e mostra a `frente`.
 * As duas faces devem ter o mesmo tamanho. `atraso` (ms) escalona viradas em sequência.
 */
export function FlipCard({
  revelada, frente, verso, atraso = 0,
}: {
  revelada: boolean
  frente: ReactNode
  verso: ReactNode
  atraso?: number
}) {
  return (
    <div className="flip-scene">
      <div className={`flip-inner ${revelada ? 'flip-virada' : ''}`} style={{ transitionDelay: `${atraso}ms` }}>
        <div className="flip-face">{verso}</div>
        <div className="flip-face-tras" aria-hidden={!revelada}>{frente}</div>
      </div>
    </div>
  )
}
