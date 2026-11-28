import type { EstadoJogadorDTO } from '../../api/types'
import { MAX_JOGADORES, MIN_JOGADORES } from '../../game/selectors'
import { Panel } from '../ui/Panel'
import { ActionPanel } from './actions/ActionPanel'
import { MeetingTable } from './table/MeetingTable'

/** Até o mínimo, mostra as vagas que faltam; depois, uma cadeira livre convidando mais gente. */
function vagasNoLobby(total: number) {
  if (total < MIN_JOGADORES) return MIN_JOGADORES - total
  return total < MAX_JOGADORES ? 1 : 0
}

function CentroDoLobby({ estado }: { estado: EstadoJogadorDTO }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center text-paper">
      <span className="text-[8px] font-bold uppercase tracking-[0.3em] sm:text-[10px]">código da sala</span>
      <span className="font-display text-xl tracking-[0.2em] sm:text-5xl sm:tracking-[0.25em]">{estado.codigoSala}</span>
      <span className="text-[8px] font-bold uppercase sm:text-xs">
        {estado.jogadores.length}/{MAX_JOGADORES} à mesa · mínimo {MIN_JOGADORES}
      </span>
    </div>
  )
}

export function LobbyLayout({ estado }: { estado: EstadoJogadorDTO }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <MeetingTable estado={estado} vagas={vagasNoLobby(estado.jogadores.length)}
        centro={<CentroDoLobby estado={estado} />} />
      <div className="flex flex-col gap-6">
        <ActionPanel estado={estado} />
        <Panel titulo="Convite" cor="bg-mustard text-ink">
          <p className="text-sm">Clique no código no topo para copiar o link de convite.</p>
        </Panel>
      </div>
    </div>
  )
}
