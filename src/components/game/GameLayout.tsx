import type { EstadoJogadorDTO } from '../../api/types'
import { Panel } from '../ui/Panel'
import { ActionPanel } from './actions/ActionPanel'
import { EventLog } from './EventLog'
import { RoleCard } from './RoleCard'
import { MeetingTable } from './table/MeetingTable'

export function GameLayout({ estado }: { estado: EstadoJogadorDTO }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="flex min-w-0 flex-col gap-6">
        <MeetingTable estado={estado} />
        <ActionPanel estado={estado} />
      </div>
      <aside className="flex flex-col gap-6">
        <RoleCard estado={estado} />
        <Panel titulo="Diário"><EventLog estado={estado} /></Panel>
      </aside>
    </div>
  )
}
