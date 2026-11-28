import type { EstadoJogadorDTO } from '../../../api/types'
import { useEtapas } from '../../../game/motion'
import { nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { DeckShuffle } from '../cards/DeckShuffle'
import { PolicyCard } from '../PolicyCard'
import { CardChoice } from '../stage/CardChoice'
import { Stage } from '../stage/Stage'
import { WaitingPanel } from './WaitingPanel'

const ETAPAS = ['embaralhando', 'escolhendo'] as const
const DURACOES = [1700] as const

/** Presidente: baralho embaralha → 3 cartas são distribuídas → escolhe uma para descartar. */
export function PresidentDiscardAction({ estado }: { estado: EstadoJogadorDTO }) {
  if (!papeis(estado).souPresidente) {
    return (
      <WaitingPanel visual={<DeckShuffle tamanho="p" />}>
        {nomeDe(estado, estado.presidenteId)} está analisando 3 políticas
      </WaitingPanel>
    )
  }
  return <PresidentStage estado={estado} />
}

function PresidentStage({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)
  const etapa = useEtapas(ETAPAS, DURACOES)
  const chanceler = nomeDe(estado, estado.chancelerId)

  return (
    <Stage
      titulo="Sessão legislativa"
      subtitulo={etapa === 'embaralhando'
        ? 'Você está comprando as 3 políticas do topo do baralho.'
        : <>Escolha a carta que vai para o <b>descarte</b>. As outras duas seguem, viradas, para <b>{chanceler}</b>.</>}
    >
      {etapa === 'embaralhando' ? (
        <DeckShuffle tamanho="g" legenda="Comprando políticas" />
      ) : (
        <CardChoice
          faces={estado.minhasCartas.map((c, i) => <PolicyCard key={i} faccao={c} tamanho="g" />)}
          entrada="deal"
          verbo={() => 'Descartar esta'}
          saidaEscolhida="discard"
          saidaOutras="pass"
          aoConfirmar={(indice) => agir({ tipo: 'DESCARTAR', indice })}
        />
      )}
    </Stage>
  )
}
