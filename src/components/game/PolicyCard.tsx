import type { Faccao } from '../../api/types'

/** Carta de política. Símbolos geométricos originais: círculo (liberal) e triângulo (fascista). */
export function PolicyCard({
  faccao, onClick, rotulo, pequena,
}: {
  faccao: Faccao
  onClick?: () => void
  rotulo?: string
  pequena?: boolean
}) {
  const liberal = faccao === 'LIBERAL'
  const classes = [
    'retro-box flex flex-col items-center justify-between',
    pequena ? 'h-24 w-16 p-1.5' : 'h-44 w-28 p-3',
    liberal ? 'bg-liberal text-paper' : 'bg-fascista text-paper',
    onClick ? 'retro-press cursor-pointer' : '',
  ].join(' ')

  const conteudo = (
    <>
      <span className={`font-display ${pequena ? 'text-[8px]' : 'text-[11px]'} tracking-widest`}>POLÍTICA</span>
      <svg viewBox="0 0 40 40" className={pequena ? 'h-8 w-8' : 'h-14 w-14'} aria-hidden>
        {liberal
          ? <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="5" />
          : <polygon points="20,5 36,34 4,34" fill="none" stroke="currentColor" strokeWidth="5" />}
      </svg>
      <span className={`font-display ${pequena ? 'text-[9px]' : 'text-sm'}`}>{liberal ? 'LIBERAL' : 'FASCISTA'}</span>
      {rotulo && <span className="mt-1 border-2 border-paper px-1 text-[10px] font-bold uppercase">{rotulo}</span>}
    </>
  )

  return onClick
    ? <button type="button" onClick={onClick} className={classes}>{conteudo}</button>
    : <div className={classes}>{conteudo}</div>
}
