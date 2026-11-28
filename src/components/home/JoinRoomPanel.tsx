import { Button } from '../ui/Button'
import { Field } from '../ui/Field'
import { Panel } from '../ui/Panel'

export const TAMANHO_CODIGO = 5

export function JoinRoomPanel({
  codigo, aoMudarCodigo, desabilitado, aoEntrar,
}: {
  codigo: string
  aoMudarCodigo: (codigo: string) => void
  desabilitado: boolean
  aoEntrar: () => void
}) {
  return (
    <Panel titulo="2b. Entrar em sala" cor="bg-fascista text-paper">
      <div className="flex flex-col gap-3">
        <Field label="Código" value={codigo} maxLength={TAMANHO_CODIGO} placeholder="ABC23"
          className="uppercase tracking-[0.4em]"
          onChange={(e) => aoMudarCodigo(e.target.value.toUpperCase())} />
        <Button variante="fascista" onClick={aoEntrar}
          disabled={desabilitado || codigo.trim().length !== TAMANHO_CODIGO}>
          Entrar
        </Button>
      </div>
    </Panel>
  )
}
