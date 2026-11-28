import { useEffect, useRef, useState, type ReactNode } from 'react'
import { SAIDA_MS, duracao } from '../../../game/motion'
import { Button } from '../../ui/Button'
import { CardBack } from '../cards/CardBack'
import { FlipCard } from '../cards/FlipCard'
import type { TamanhoCarta } from '../cards/tamanhos'

type Saida = 'discard' | 'enact' | 'pass'

const CLASSE_SAIDA: Record<Saida, string> = {
  discard: 'animate-discard',
  enact: 'animate-enact',
  pass: 'animate-pass',
}

const CLASSE_ENTRADA = { deal: 'animate-deal', slide: 'animate-slide-in' } as const

/** Se o servidor recusar a ação, as cartas voltam depois deste tempo. */
const VOLTAR_SE_RECUSADO_MS = 2500

/**
 * Mão de cartas para escolher UMA: toque seleciona (a carta sobe), o botão confirma
 * e as cartas saem animadas antes de a ação ir para o servidor.
 */
export function CardChoice({
  faces, revelada = true, tamanho = 'g', entrada = 'deal', verbo, saidaEscolhida, saidaOutras,
  aoConfirmar, extra,
}: {
  faces: ReactNode[]
  revelada?: boolean
  tamanho?: TamanhoCarta
  entrada?: keyof typeof CLASSE_ENTRADA
  verbo: (indice: number) => string
  saidaEscolhida: Saida
  saidaOutras?: Saida
  aoConfirmar: (indice: number) => void
  extra?: ReactNode
}) {
  const [escolhida, setEscolhida] = useState<number | null>(null)
  const [saindo, setSaindo] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // ao virar as cartas de novo (nova mão), limpa a escolha
  useEffect(() => { if (!revelada) setEscolhida(null) }, [revelada])

  const confirmar = () => {
    if (escolhida === null) return
    setSaindo(true)
    timers.current.push(
      setTimeout(() => aoConfirmar(escolhida), duracao(SAIDA_MS)),
      setTimeout(() => { setSaindo(false); setEscolhida(null) }, duracao(SAIDA_MS + VOLTAR_SE_RECUSADO_MS)),
    )
  }

  const classeDaCarta = (i: number) => {
    if (!saindo) return CLASSE_ENTRADA[entrada]
    if (i === escolhida) return CLASSE_SAIDA[saidaEscolhida]
    return saidaOutras ? CLASSE_SAIDA[saidaOutras] : ''
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-wrap justify-center gap-3 sm:gap-6">
        {faces.map((face, i) => (
          <div key={i} className={classeDaCarta(i)} style={!saindo ? { animationDelay: `${i * 140}ms` } : undefined}>
            <button
              type="button"
              disabled={!revelada || saindo}
              onClick={() => setEscolhida(i)}
              aria-pressed={escolhida === i}
              className={[
                'block transition-transform duration-150 [transition-timing-function:steps(3)]',
                revelada && !saindo ? 'cursor-pointer hover:-translate-y-2' : 'cursor-default',
                escolhida === i ? '-translate-y-6 outline-4 outline-offset-4 outline-mustard' : '',
                escolhida !== null && escolhida !== i && !saindo ? 'opacity-60' : '',
              ].join(' ')}
            >
              <FlipCard revelada={revelada} frente={face} verso={<CardBack tamanho={tamanho} />} />
            </button>
          </div>
        ))}
      </div>

      {revelada && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button grande variante="mostarda" disabled={escolhida === null || saindo} onClick={confirmar}>
            {escolhida === null ? 'Escolha uma carta' : verbo(escolhida)}
          </Button>
          {extra}
        </div>
      )}
    </div>
  )
}
