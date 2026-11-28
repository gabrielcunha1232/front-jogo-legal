import type { Faccao } from '../../../api/types'
import { useEtapas } from '../../../game/motion'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { CardBack } from '../cards/CardBack'
import { FlipCard } from '../cards/FlipCard'
import { PolicyCard } from '../PolicyCard'
import { Stage } from '../stage/Stage'

const ETAPAS = ['distribuindo', 'virando'] as const
const DURACOES = [700] as const

/** Resultado de "Espiar baralho": as 3 cartas do topo chegam e viram uma a uma. */
export function SpyReveal() {
  const cartas = useGame((s) => s.cartasEspiadas)
  if (!cartas) return null
  return <Conteudo cartas={cartas} />
}

function Conteudo({ cartas }: { cartas: Faccao[] }) {
  const fechar = useGame((s) => s.dispensarEspiadas)
  const etapa = useEtapas(ETAPAS, DURACOES)

  return (
    <Stage camada="revelacao" selo="espiando o baralho" titulo="Topo do baralho"
      subtitulo="Da esquerda (próxima a sair) para a direita. A ordem não muda."
      rodape={<Button grande variante="mostarda" onClick={fechar}>Devolver ao baralho</Button>}>
      <div className="flex flex-wrap justify-center gap-4">
        {cartas.map((c, i) => (
          <div key={i} className="animate-deal" style={{ animationDelay: `${i * 140}ms` }}>
            <FlipCard revelada={etapa === 'virando'} atraso={i * 260}
              verso={<CardBack tamanho="m" />} frente={<PolicyCard faccao={c} tamanho="m" />} />
          </div>
        ))}
      </div>
    </Stage>
  )
}
