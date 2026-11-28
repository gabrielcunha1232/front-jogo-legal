import type { EstadoJogadorDTO } from '../../../api/types'
import { nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { Panel } from '../../ui/Panel'
import { WaitingPanel } from './WaitingPanel'

export function VotingAction({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)

  if (papeis(estado).eu?.jaVotou) {
    return <WaitingPanel>Voto registrado. Aguardando a mesa</WaitingPanel>
  }

  return (
    <Panel titulo="Votação" cor="bg-mustard text-ink">
      <p className="mb-4 text-sm">
        Aprovar o governo <b>{nomeDe(estado, estado.presidenteId)}</b> (presidente)
        {' + '}<b>{nomeDe(estado, estado.chancelerId)}</b> (chanceler)?
      </p>
      <div className="flex gap-3">
        <Button grande variante="liberal" className="flex-1" onClick={() => agir({ tipo: 'VOTAR', voto: 'SIM' })}>
          Ja! / Sim
        </Button>
        <Button grande variante="fascista" className="flex-1" onClick={() => agir({ tipo: 'VOTAR', voto: 'NAO' })}>
          Nein / Não
        </Button>
      </div>
    </Panel>
  )
}
