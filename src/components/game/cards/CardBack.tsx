import { TAMANHO, type TamanhoCarta } from './tamanhos'

/** Verso das cartas: tinta com moldura dupla e losango, sem revelar nada. */
export function CardBack({ tamanho = 'm', rotulo = 'BLEFE' }: { tamanho?: TamanhoCarta; rotulo?: string }) {
  return (
    <div className={`retro-box flex items-center justify-center bg-ink text-mustard ${TAMANHO[tamanho]}`}>
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 border-2 border-mustard">
        <svg viewBox="0 0 40 40" className="h-1/3 w-1/3" aria-hidden>
          <polygon points="20,3 37,20 20,37 3,20" fill="none" stroke="currentColor" strokeWidth="4" />
          <polygon points="20,13 27,20 20,27 13,20" fill="currentColor" />
        </svg>
        {tamanho !== 'p' && <span className="font-display text-[10px] tracking-[0.25em]">{rotulo}</span>}
      </div>
    </div>
  )
}
