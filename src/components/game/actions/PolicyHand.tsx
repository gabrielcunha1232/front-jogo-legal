import type { Faccao } from '../../../api/types'
import { PolicyCard } from '../PolicyCard'

/** Mão de políticas clicáveis (usada pelo presidente e pelo chanceler). */
export function PolicyHand({
  cartas, rotulo, aoEscolher,
}: {
  cartas: Faccao[]
  rotulo: string
  aoEscolher: (indice: number) => void
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {cartas.map((c, indice) => (
        <PolicyCard key={indice} faccao={c} rotulo={rotulo} onClick={() => aoEscolher(indice)} />
      ))}
    </div>
  )
}
