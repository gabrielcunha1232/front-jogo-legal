import type { Faccao, JogadorDTO } from '../../../api/types'

/** Cadeira: avatar quadrado + nome. Uma cadeira sem jogador é uma vaga tracejada (lobby). */
export function Seat({
  jogador, souEu, aliado, investigado, agindo, anfitriao,
}: {
  jogador: JogadorDTO | null
  souEu?: boolean
  aliado?: boolean
  investigado?: Faccao
  agindo?: boolean
  anfitriao?: boolean
}) {
  if (!jogador) {
    return (
      <div className="flex w-14 flex-col items-center gap-1 opacity-60 sm:w-20">
        <span className="grid h-9 w-9 place-items-center border-3 border-dashed border-ink-soft font-display text-ink-soft sm:h-14 sm:w-14">+</span>
        <span className="text-[9px] font-bold uppercase text-ink-soft sm:text-[10px]">vaga</span>
      </div>
    )
  }

  const morto = !jogador.vivo

  return (
    <div className={`relative flex w-14 flex-col items-center gap-1 sm:w-20 ${agindo && !morto ? 'animate-float' : ''}`}>
      {agindo && !morto && (
        <span className="absolute -top-5 right-0 z-10 border-2 border-ink bg-paper px-1 font-display text-[10px] leading-tight shadow-hard-sm sm:-right-1">
          <span className="animate-blink">…</span>
        </span>
      )}
      <span className={[
        'animate-deal relative grid h-9 w-9 place-items-center border-3 border-ink font-display text-base text-paper sm:h-14 sm:w-14 sm:text-xl',
        morto ? 'bg-ink-soft' : aliado ? 'bg-fascista' : 'bg-ink',
        souEu ? 'outline-3 outline-offset-2 outline-mustard' : '',
        'shadow-hard',
      ].join(' ')}>
        {jogador.nome.slice(0, 1).toUpperCase()}
        {morto && <span className="animate-stamp absolute inset-0 grid place-items-center text-2xl text-fascista sm:text-3xl">✕</span>}
        {investigado && (
          <span className={`absolute -bottom-2 -right-2 border-2 border-ink px-0.5 text-[8px] font-bold leading-tight
            ${investigado === 'LIBERAL' ? 'bg-liberal' : 'bg-fascista'}`}>
            {investigado === 'LIBERAL' ? 'LIB' : 'FAS'}
          </span>
        )}
      </span>
      <span className={`max-w-full truncate border-2 border-ink px-1 text-[9px] font-bold leading-tight sm:text-xs
        ${souEu ? 'bg-mustard' : 'bg-paper'} ${morto ? 'line-through opacity-70' : ''}`}>
        {jogador.nome}
      </span>
      {anfitriao && <span className="text-[8px] font-bold uppercase sm:text-[9px]">anfitrião</span>}
    </div>
  )
}
