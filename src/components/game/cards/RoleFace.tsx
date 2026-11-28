import type { Faccao } from '../../../api/types'
import { TAMANHO, type TamanhoCarta } from './tamanhos'

/** Frente da carta de papel secreto. */
export function RoleFace({ faccao, hitler, tamanho = 'g' }: { faccao: Faccao; hitler: boolean; tamanho?: TamanhoCarta }) {
  const liberal = faccao === 'LIBERAL'
  const nome = hitler ? 'HITLER' : liberal ? 'LIBERAL' : 'FASCISTA'
  const lema = hitler ? 'Seja eleito chanceler' : liberal ? 'Proteja a república' : 'Ajude Hitler a subir'

  return (
    <div className={`retro-box flex flex-col items-center justify-between text-paper ${TAMANHO[tamanho]}
      ${liberal ? 'bg-liberal' : 'bg-fascista'}`}>
      <span className="text-[10px] font-bold uppercase tracking-[0.3em]">papel</span>
      <svg viewBox="0 0 40 40" className="h-1/3 w-1/3" aria-hidden>
        {liberal
          ? <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="5" />
          : hitler
            ? <><polygon points="20,5 36,34 4,34" fill="currentColor" /><circle cx="20" cy="25" r="4" fill="var(--color-fascista)" /></>
            : <polygon points="20,5 36,34 4,34" fill="none" stroke="currentColor" strokeWidth="5" />}
      </svg>
      <span className={`font-display ${tamanho === 'p' ? 'text-[9px]' : 'text-sm sm:text-2xl'}`}>{nome}</span>
      {tamanho !== 'p' && <span className="hidden text-[10px] uppercase sm:block">{lema}</span>}
    </div>
  )
}
