import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { Modal } from '../../ui/Modal'
import { PolicyCard } from '../PolicyCard'

/** Resultado do poder "Espiar baralho" (evento privado CartasEspiadas). */
export function SpyModal() {
  const cartas = useGame((s) => s.cartasEspiadas)
  const fechar = useGame((s) => s.dispensarEspiadas)
  if (!cartas) return null

  return (
    <Modal aoFechar={fechar}>
      <div className="retro-box bg-paper p-5">
        <h2 className="mb-1 font-display text-lg">Topo do baralho</h2>
        <p className="mb-4 text-xs">Da esquerda (próxima) para a direita. Guarde segredo… ou não.</p>
        <div className="mb-4 flex justify-center gap-3">
          {cartas.map((c, i) => <PolicyCard key={i} faccao={c} pequena />)}
        </div>
        <Button onClick={fechar}>Entendi</Button>
      </div>
    </Modal>
  )
}
