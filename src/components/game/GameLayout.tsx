import type { EstadoJogadorDTO } from '../../api/types'
import { Panel } from '../ui/Panel'
import { ActionPanel } from './actions/ActionPanel'
import { Board } from './Board'
import { EventLog } from './EventLog'
import { PlayerList } from './PlayerList'
import { RoleCard } from './RoleCard'

export function GameLayout({ estado }: { estado: EstadoJogadorDTO }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="flex min-w-0 flex-col gap-6">
        <Board estado={estado} />
        <ActionPanel estado={estado} />
      </div>
      <aside className="flex flex-col gap-6">
        <RoleCard estado={estado} />
        <Panel titulo="Mesa"><PlayerList estado={estado} /></Panel>
        <Panel titulo="Diário"><EventLog estado={estado} /></Panel>
      </aside>
    </div>
  )
}
