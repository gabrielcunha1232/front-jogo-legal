import type { EstadoJogadorDTO } from '../../../api/types'
import { MAX_JOGADORES, MIN_JOGADORES, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { Panel } from '../../ui/Panel'
import { WaitingPanel } from './WaitingPanel'

export function LobbyAction({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)
  const total = estado.jogadores.length
  const pode = total >= MIN_JOGADORES && total <= MAX_JOGADORES

  if (!papeis(estado).souAnfitriao) {
    return <WaitingPanel>O anfitrião inicia a partida ({total}/{MIN_JOGADORES}+ jogadores)</WaitingPanel>
  }

  return (
    <Panel titulo="Lobby" cor="bg-mustard text-ink">
      <p className="mb-3 text-sm">
        {pode ? 'Mesa pronta.' : `Precisa de ${MIN_JOGADORES} a ${MAX_JOGADORES} jogadores (agora: ${total}).`}
      </p>
      <Button grande disabled={!pode} onClick={() => agir({ tipo: 'INICIAR' })}>Iniciar partida</Button>
    </Panel>
  )
}
