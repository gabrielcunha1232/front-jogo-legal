import type { EstadoJogadorDTO } from '../../api/types'
import { FASCISTAS_PARA_VENCER, LIBERAIS_PARA_VENCER } from '../../game/selectors'

/** Placar de bolso para o centro da mesa no celular. Tocar abre o tabuleiro completo. */
export function BoardMini({ estado, onClick }: { estado: EstadoJogadorDTO; onClick: () => void }) {
  const perigo = estado.eleicoesFracassadas >= 2

  return (
    <button type="button" onClick={onClick} aria-label="Ver tabuleiro completo"
      className="retro-press flex cursor-pointer flex-col items-center gap-1.5 text-paper">
      <span className="flex gap-1.5">
        <span className="border-2 border-ink bg-liberal px-2 py-1 font-display text-base leading-none shadow-hard-sm">
          {estado.liberaisPromulgadas}<span className="text-[10px]">/{LIBERAIS_PARA_VENCER}</span>
        </span>
        <span className="border-2 border-ink bg-fascista px-2 py-1 font-display text-base leading-none shadow-hard-sm">
          {estado.fascistasPromulgadas}<span className="text-[10px]">/{FASCISTAS_PARA_VENCER}</span>
        </span>
      </span>
      <span className="flex items-center gap-1">
        {[1, 2, 3].map((n) => (
          <span key={n} className={[
            'h-2.5 w-2.5 rounded-full border-2 border-ink',
            n <= estado.eleicoesFracassadas ? 'bg-mustard' : 'bg-paper',
            perigo && n === 3 ? 'animate-blink' : '',
          ].join(' ')} />
        ))}
      </span>
      <span className="text-[8px] font-bold uppercase tracking-widest underline">tabuleiro</span>
    </button>
  )
}
