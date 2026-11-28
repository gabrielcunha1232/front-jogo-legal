import { useState } from 'react'
import type { EstadoJogadorDTO, UUID } from '../../../api/types'
import { candidatosAChanceler, nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { PlayerList } from '../PlayerList'
import { Stage } from '../stage/Stage'
import { WaitingPanel } from './WaitingPanel'

export function NominationAction({ estado }: { estado: EstadoJogadorDTO }) {
  if (!papeis(estado).souPresidente) {
    return <WaitingPanel>{nomeDe(estado, estado.presidenteId)} está escolhendo um chanceler</WaitingPanel>
  }
  return <NominationStage estado={estado} />
}

function NominationStage({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)
  const [candidato, setCandidato] = useState<UUID | null>(null)

  return (
    <Stage
      titulo="Você é o presidente"
      selo="nomeação"
      subtitulo="Escolha seu chanceler. Quem fez parte do último governo eleito pode estar inelegível."
      rodape={
        <Button grande variante="mostarda" disabled={!candidato}
          onClick={() => candidato && agir({ tipo: 'NOMEAR_CHANCELER', alvoId: candidato })}>
          {candidato ? `Nomear ${nomeDe(estado, candidato)}` : 'Escolha um jogador'}
        </Button>
      }
    >
      <div className="retro-box w-full max-w-xl bg-paper p-3 text-left text-ink">
        <PlayerList estado={estado} selecionaveis={candidatosAChanceler(estado)} selecionado={candidato}
          onSelecionar={setCandidato} />
      </div>
    </Stage>
  )
}
