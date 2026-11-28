import type { EstadoJogadorDTO } from '../../../api/types'
import { candidatosAChanceler, nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Panel } from '../../ui/Panel'
import { PlayerList } from '../PlayerList'
import { WaitingPanel } from './WaitingPanel'

export function NominationAction({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)

  if (!papeis(estado).souPresidente) {
    return <WaitingPanel>{nomeDe(estado, estado.presidenteId)} está escolhendo um chanceler</WaitingPanel>
  }

  return (
    <Panel titulo="Você é o presidente" cor="bg-ink text-paper">
      <p className="mb-3 text-sm">
        Escolha um chanceler. Quem fez parte do último governo eleito pode estar inelegível.
      </p>
      <PlayerList
        estado={estado}
        selecionaveis={candidatosAChanceler(estado)}
        onSelecionar={(alvoId) => agir({ tipo: 'NOMEAR_CHANCELER', alvoId })}
      />
    </Panel>
  )
}
