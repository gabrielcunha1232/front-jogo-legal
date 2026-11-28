import type { EstadoJogadorDTO } from '../../../api/types'
import { nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Panel } from '../../ui/Panel'
import { PolicyHand } from './PolicyHand'
import { WaitingPanel } from './WaitingPanel'

export function PresidentDiscardAction({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)

  if (!papeis(estado).souPresidente) {
    return <WaitingPanel>{nomeDe(estado, estado.presidenteId)} está analisando 3 políticas</WaitingPanel>
  }

  return (
    <Panel titulo="Descarte uma política" cor="bg-ink text-paper">
      <p className="mb-3 text-sm">
        Clique na carta que vai para o descarte. As outras duas seguem para {nomeDe(estado, estado.chancelerId)}.
      </p>
      <PolicyHand cartas={estado.minhasCartas} rotulo="descartar"
        aoEscolher={(indice) => agir({ tipo: 'DESCARTAR', indice })} />
    </Panel>
  )
}
