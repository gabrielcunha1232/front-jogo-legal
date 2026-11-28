import type { EstadoJogadorDTO, Voto } from '../../../api/types'
import { nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { CardBack } from '../cards/CardBack'
import { VoteCard } from '../cards/VoteCard'
import { CardChoice } from '../stage/CardChoice'
import { Stage } from '../stage/Stage'
import { WaitingPanel } from './WaitingPanel'

const OPCOES: Voto[] = ['SIM', 'NAO']

/** Votação: duas cédulas na tela; a escolhida "entra na urna". Placar só quando todos votarem. */
export function VotingAction({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)
  const vivos = estado.jogadores.filter((j) => j.vivo)
  const votaram = vivos.filter((j) => j.jaVotou).length

  if (papeis(estado).eu?.jaVotou) {
    return (
      <WaitingPanel visual={<div className="animate-float"><CardBack tamanho="p" /></div>}>
        Voto lacrado. {votaram}/{vivos.length} votaram
      </WaitingPanel>
    )
  }

  return (
    <Stage
      titulo="Votação"
      selo={`${votaram}/${vivos.length} já votaram`}
      subtitulo={<>Aprovar o governo <b>{nomeDe(estado, estado.presidenteId)}</b> (presidente)
        {' + '}<b>{nomeDe(estado, estado.chancelerId)}</b> (chanceler)?</>}
    >
      <CardChoice
        faces={OPCOES.map((v) => <VoteCard key={v} voto={v} />)}
        entrada="deal"
        verbo={(i) => (OPCOES[i] === 'SIM' ? 'Votar JA!' : 'Votar NEIN')}
        saidaEscolhida="enact"
        saidaOutras="discard"
        aoConfirmar={(i) => agir({ tipo: 'VOTAR', voto: OPCOES[i] })}
      />
    </Stage>
  )
}
