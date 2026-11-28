import type { Faccao } from '../../../api/types'
import { TAMANHO, type TamanhoCarta } from './tamanhos'

/** Carteirinha de partido: o que a investigação revela (o partido, nunca se é Hitler). */
export function PartyCard({ faccao, nome, tamanho = 'g' }: { faccao: Faccao; nome: string; tamanho?: TamanhoCarta }) {
  const liberal = faccao === 'LIBERAL'
  return (
    <div className={`retro-box flex flex-col items-center justify-center gap-3 text-paper ${TAMANHO[tamanho]}
      ${liberal ? 'bg-liberal' : 'bg-fascista'}`}>
      <span className="text-[8px] font-bold uppercase tracking-[0.2em] sm:text-[10px]">filiação de</span>
      <span className="max-w-full truncate font-display text-sm sm:text-lg">{nome}</span>
      <span className="border-3 border-paper px-1 py-1 font-display text-[11px] sm:px-2 sm:text-xl">{liberal ? 'LIBERAL' : 'FASCISTA'}</span>
    </div>
  )
}
