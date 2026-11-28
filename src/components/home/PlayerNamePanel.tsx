import { Field } from '../ui/Field'
import { Panel } from '../ui/Panel'

/** Mesmo limite do backend: @Size(max = 20) em CriarSalaRequest/EntrarSalaRequest. */
export const NOME_MAX = 20

export const nomeValido = (nome: string) => nome.trim().length > 0 && nome.trim().length <= NOME_MAX

export function PlayerNamePanel({ nome, aoMudar }: { nome: string; aoMudar: (nome: string) => void }) {
  return (
    <Panel titulo="1. Seu nome" className="md:col-span-2">
      <Field label="Como a mesa vai te chamar" value={nome} maxLength={NOME_MAX} autoFocus
        placeholder="ex.: Ana" onChange={(e) => aoMudar(e.target.value)} />
    </Panel>
  )
}
