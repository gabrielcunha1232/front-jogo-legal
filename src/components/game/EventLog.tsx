import { useEffect, useRef } from 'react'
import type { EstadoJogadorDTO } from '../../api/types'
import { descreverEvento, type Tom } from '../../game/labels'
import { useGame } from '../../store/game'

const corTom: Record<Tom, string> = {
  neutro: 'border-ink',
  liberal: 'border-liberal text-liberal',
  fascista: 'border-fascista text-fascista',
  alerta: 'border-mustard',
  segredo: 'border-olive text-olive italic',
}

export function EventLog({ estado }: { estado: EstadoJogadorDTO }) {
  const log = useGame((s) => s.log)
  const lista = useRef<HTMLOListElement>(null)

  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight })
  }, [log.length])

  if (log.length === 0) return <p className="text-sm text-ink-soft">Nada aconteceu ainda.</p>

  return (
    <ol ref={lista} className="flex max-h-72 flex-col gap-1 overflow-y-auto pr-1 text-xs">
      {log.map(({ seq, evento, privado }) => {
        const { texto, tom } = descreverEvento(evento, estado)
        return (
          <li key={seq} className={`border-l-4 pl-2 ${corTom[tom]}`}>
            {privado && <span className="mr-1 font-bold">[privado]</span>}{texto}
          </li>
        )
      })}
    </ol>
  )
}
