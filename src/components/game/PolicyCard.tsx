import type { Faccao } from '../../api/types'
import { ICONE, TAMANHO, TEXTO, type TamanhoCarta } from './cards/tamanhos'

/** Carta de política. Símbolos geométricos originais: círculo (liberal) e triângulo (fascista). */
export function PolicyCard({
  faccao, onClick, rotulo, tamanho = 'm',
}: {
  faccao: Faccao
  onClick?: () => void
  rotulo?: string
  tamanho?: TamanhoCarta
}) {
  const liberal = faccao === 'LIBERAL'
  const classes = [
    'retro-box flex flex-col items-center justify-between',
    TAMANHO[tamanho],
    liberal ? 'bg-liberal text-paper' : 'bg-fascista text-paper',
    onClick ? 'retro-press cursor-pointer' : '',
  ].join(' ')

  const conteudo = (
    <>
      <span className={`font-display tracking-widest ${TEXTO[tamanho].topo}`}>POLÍTICA</span>
      <svg viewBox="0 0 40 40" className={ICONE[tamanho]} aria-hidden>
        {liberal
          ? <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="5" />
          : <polygon points="20,5 36,34 4,34" fill="none" stroke="currentColor" strokeWidth="5" />}
      </svg>
      <span className={`font-display ${TEXTO[tamanho].nome}`}>{liberal ? 'LIBERAL' : 'FASCISTA'}</span>
      {rotulo && <span className="mt-1 border-2 border-paper px-1 text-[10px] font-bold uppercase">{rotulo}</span>}
    </>
  )

  return onClick
    ? <button type="button" onClick={onClick} className={classes}>{conteudo}</button>
    : <div className={classes}>{conteudo}</div>
}
