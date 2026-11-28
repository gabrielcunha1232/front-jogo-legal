import { Button } from '../ui/Button'
import { Panel } from '../ui/Panel'

export function CreateRoomPanel({ desabilitado, aoCriar }: { desabilitado: boolean; aoCriar: () => void }) {
  return (
    <Panel titulo="2a. Criar sala" cor="bg-liberal text-paper">
      <p className="mb-4 text-sm">Você vira anfitrião e compartilha o código com a mesa.</p>
      <Button variante="liberal" disabled={desabilitado} onClick={aoCriar}>Criar sala</Button>
    </Panel>
  )
}
