import type { ReactNode } from 'react'
import { Panel } from '../../ui/Panel'

/** Exibido para quem não é a vez de agir. */
export function WaitingPanel({ children }: { children: ReactNode }) {
  return (
    <Panel titulo="Aguarde">
      <p className="text-sm">{children}<span className="animate-blink">_</span></p>
    </Panel>
  )
}
