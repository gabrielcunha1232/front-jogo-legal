import type { EstadoJogadorDTO } from '../../api/types'
import { MAX_JOGADORES } from '../../game/selectors'
import { Panel } from '../ui/Panel'
import { ActionPanel } from './actions/ActionPanel'
import { PlayerList } from './PlayerList'

export function LobbyLayout({ estado }: { estado: EstadoJogadorDTO }) {
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_320px]">
      <Panel titulo={`Mesa (${estado.jogadores.length}/${MAX_JOGADORES})`}>
        <PlayerList estado={estado} />
      </Panel>
      <div className="flex flex-col gap-6">
        <ActionPanel estado={estado} />
        <Panel titulo="Convite" cor="bg-mustard text-ink">
          <p className="text-sm">
            Compartilhe o código <b className="tracking-widest">{estado.codigoSala}</b> ou clique nele no topo
            para copiar o link.
          </p>
        </Panel>
      </div>
    </div>
  )
}
