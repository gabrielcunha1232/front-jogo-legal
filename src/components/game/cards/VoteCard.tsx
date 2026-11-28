import type { Voto } from '../../../api/types'
import { TAMANHO, type TamanhoCarta } from './tamanhos'

/** Cédula de voto: "JA!" em papel, "NEIN" em tinta. */
export function VoteCard({ voto, tamanho = 'g' }: { voto: Voto; tamanho?: TamanhoCarta }) {
  const sim = voto === 'SIM'
  return (
    <div className={`retro-box flex flex-col items-center justify-center gap-2 ${TAMANHO[tamanho]}
      ${sim ? 'bg-paper text-ink' : 'bg-ink text-paper outline-3 outline-paper -outline-offset-8'}`}>
      <span className="font-display text-2xl sm:text-5xl">{sim ? 'JA!' : 'NEIN'}</span>
      <span className="text-[10px] font-bold uppercase tracking-widest sm:text-xs">{sim ? 'sim' : 'não'}</span>
    </div>
  )
}
