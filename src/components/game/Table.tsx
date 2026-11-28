import type { ReactNode } from 'react'
import type { StatusConexao } from '../../api/socket'
import type { EstadoJogadorDTO } from '../../api/types'
import { WaitingPanel } from './actions/WaitingPanel'
import { GameLayout } from './GameLayout'
import { LobbyLayout } from './LobbyLayout'
import { ErrorToast } from './overlays/ErrorToast'
import { GameOverModal } from './overlays/GameOverModal'
import { Headline } from './overlays/Headline'
import { InvestigationReveal } from './overlays/InvestigationReveal'
import { RoleReveal } from './overlays/RoleReveal'
import { SpyReveal } from './overlays/SpyReveal'
import { TableHeader } from './TableHeader'

/** Mesa completa. Não sabe de onde vem o estado (socket real ou demo). */
export function Table({
  codigo, estado, status, aoSair, extraTopo,
}: {
  codigo: string
  estado: EstadoJogadorDTO | null
  status: StatusConexao
  aoSair: () => void
  extraTopo?: ReactNode
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <TableHeader codigo={codigo} fase={estado?.fase} status={status} aoSair={aoSair} extra={extraTopo} />

      {!estado ? <WaitingPanel>Sincronizando com a mesa</WaitingPanel>
        : estado.fase === 'AGUARDANDO_JOGADORES' ? <LobbyLayout estado={estado} />
        : <GameLayout estado={estado} />}

      <Headline />
      <RoleReveal />
      <InvestigationReveal />
      <SpyReveal />
      <ErrorToast />
      <GameOverModal aoSair={aoSair} />
    </div>
  )
}
