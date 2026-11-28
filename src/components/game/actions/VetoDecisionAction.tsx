import type { EstadoJogadorDTO } from '../../../api/types'
import { nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { Panel } from '../../ui/Panel'
import { WaitingPanel } from './WaitingPanel'

export function VetoDecisionAction({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)

  if (!papeis(estado).souPresidente) {
    return <WaitingPanel>{nomeDe(estado, estado.presidenteId)} está decidindo sobre o veto</WaitingPanel>
  }

  return (
    <Panel titulo="Veto proposto" cor="bg-mustard text-ink">
      <p className="mb-4 text-sm">
        {nomeDe(estado, estado.chancelerId)} quer vetar a agenda.
        Aceitar descarta as cartas e conta como eleição fracassada.
      </p>
      <div className="flex gap-3">
        <Button variante="liberal" onClick={() => agir({ tipo: 'DECIDIR_VETO', aceitar: true })}>Aceitar veto</Button>
        <Button variante="fascista" onClick={() => agir({ tipo: 'DECIDIR_VETO', aceitar: false })}>Recusar</Button>
      </div>
    </Panel>
  )
}
