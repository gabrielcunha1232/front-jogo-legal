import type { EstadoJogadorDTO } from '../../../api/types'
import { nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { CardBack } from '../cards/CardBack'
import { Stage } from '../stage/Stage'
import { WaitingPanel } from './WaitingPanel'

export function VetoDecisionAction({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)
  const chanceler = nomeDe(estado, estado.chancelerId)

  if (!papeis(estado).souPresidente) {
    return <WaitingPanel>{nomeDe(estado, estado.presidenteId)} está decidindo sobre o veto</WaitingPanel>
  }

  return (
    <Stage
      titulo="Veto proposto"
      subtitulo={<><b>{chanceler}</b> quer vetar esta agenda. Aceitar descarta as duas cartas e conta como eleição fracassada.</>}
      rodape={
        <>
          <Button grande variante="liberal" onClick={() => agir({ tipo: 'DECIDIR_VETO', aceitar: true })}>Aceitar veto</Button>
          <Button grande variante="fascista" onClick={() => agir({ tipo: 'DECIDIR_VETO', aceitar: false })}>Recusar</Button>
        </>
      }
    >
      <div className="flex gap-4">
        {[0, 1].map((i) => (
          <div key={i} className="animate-deal" style={{ animationDelay: `${i * 140}ms` }}>
            <div className="animate-float" style={{ animationDelay: `${i * 300}ms` }}><CardBack tamanho="g" rotulo="VETO?" /></div>
          </div>
        ))}
      </div>
    </Stage>
  )
}
