import type { EstadoJogadorDTO } from '../../../api/types'
import { nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { Panel } from '../../ui/Panel'
import { PolicyHand } from './PolicyHand'
import { WaitingPanel } from './WaitingPanel'

export function ChancellorEnactAction({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)

  if (!papeis(estado).souChanceler) {
    return <WaitingPanel>{nomeDe(estado, estado.chancelerId)} está escolhendo a política</WaitingPanel>
  }

  return (
    <Panel titulo="Promulgue uma política" cor="bg-olive text-paper">
      <p className="mb-3 text-sm">Clique na carta que será promulgada. A outra é descartada.</p>
      <PolicyHand cartas={estado.minhasCartas} rotulo="promulgar"
        aoEscolher={(indice) => agir({ tipo: 'PROMULGAR', indice })} />
      {estado.vetoDisponivel && (
        <Button className="mt-4" variante="mostarda" onClick={() => agir({ tipo: 'PROPOR_VETO' })}>
          Propor veto
        </Button>
      )}
    </Panel>
  )
}
