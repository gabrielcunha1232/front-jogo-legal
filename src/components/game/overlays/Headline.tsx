import { useEffect, useRef, useState } from 'react'
import { duracao } from '../../../game/motion'
import { manchete, type Manchete } from '../../../game/manchetes'
import { useGame } from '../../../store/game'

const TEMPO_NA_TELA_MS = 2200

const COR: Record<Manchete['cor'], string> = {
  tinta: 'bg-ink text-paper',
  liberal: 'bg-liberal text-paper',
  fascista: 'bg-fascista text-paper',
  mostarda: 'bg-mustard text-ink',
}

/**
 * Carimbo de jornal para acontecimentos públicos. Fila: um evento como
 * VotosRevelados + GovernoEleito chega junto, e cada um ganha seu momento.
 * Não bloqueia cliques (pointer-events-none).
 */
export function Headline() {
  const log = useGame((s) => s.log)
  const historicoAte = useGame((s) => s.historicoAte)
  const [fila, setFila] = useState<(Manchete & { seq: number })[]>([])
  const vistoAte = useRef(0)

  useEffect(() => {
    const novas = log.filter((e) => e.seq > Math.max(vistoAte.current, historicoAte) && !e.privado)
    if (novas.length === 0) return
    vistoAte.current = novas[novas.length - 1].seq
    const estado = useGame.getState().estado
    const manchetes = novas.flatMap((e) => {
      const m = manchete(e.evento, estado)
      return m ? [{ ...m, seq: e.seq }] : []
    })
    if (manchetes.length) setFila((f) => [...f, ...manchetes])
  }, [log, historicoAte])

  const atual = fila[0]

  useEffect(() => {
    if (!atual) return
    const t = setTimeout(() => setFila((f) => f.slice(1)), duracao(TEMPO_NA_TELA_MS) || 1200)
    return () => clearTimeout(t)
  }, [atual])

  if (!atual) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 top-1/4 z-[45] flex justify-center px-4" aria-live="polite">
      <div key={atual.seq}
        className={`retro-box animate-stamp px-6 py-4 text-center ${COR[atual.cor]}`}
        style={{ boxShadow: 'var(--shadow-hard-lg)' }}>
        <p className="font-display text-3xl uppercase sm:text-5xl">{atual.titulo}</p>
        {atual.linha && <p className="mt-1 text-sm font-bold uppercase tracking-widest">{atual.linha}</p>}
      </div>
    </div>
  )
}
