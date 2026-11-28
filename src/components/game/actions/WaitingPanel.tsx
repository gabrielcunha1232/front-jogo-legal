import type { ReactNode } from 'react'
import { Panel } from '../../ui/Panel'

/** Exibido para quem não é a vez de agir. `visual` mostra o que está acontecendo do outro lado. */
export function WaitingPanel({ children, visual }: { children: ReactNode; visual?: ReactNode }) {
  return (
    <Panel titulo="Aguarde">
      <div className="flex items-center gap-5">
        {visual && <div className="shrink-0 py-2">{visual}</div>}
        <p className="text-sm">{children}<span className="animate-blink">_</span></p>
      </div>
    </Panel>
  )
}
