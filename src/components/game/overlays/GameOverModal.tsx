import { MOTIVO } from '../../../game/labels'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { Modal } from '../../ui/Modal'

export function GameOverModal({ aoSair }: { aoSair: () => void }) {
  const fim = useGame((s) => s.fimDeJogo)
  if (!fim) return null
  const liberal = fim.vencedora === 'LIBERAL'

  return (
    <Modal>
      <div className={`retro-box p-6 text-paper ${liberal ? 'bg-liberal' : 'bg-fascista'}`}
        style={{ boxShadow: 'var(--shadow-hard-lg)' }}>
        <p className="text-xs font-bold uppercase tracking-widest">Fim de jogo</p>
        <h2 className="my-2 font-display text-4xl">{liberal ? 'Liberais' : 'Fascistas'} vencem</h2>
        <p className="mb-6">{MOTIVO[fim.motivo]}</p>
        <Button variante="papel" onClick={aoSair}>Voltar ao início</Button>
      </div>
    </Modal>
  )
}
