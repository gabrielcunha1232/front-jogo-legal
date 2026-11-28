import type { EstadoJogadorDTO } from '../../api/types'
import { PODER } from '../../game/labels'
import { FASCISTAS_PARA_VENCER, LIBERAIS_PARA_VENCER, poderesDaTrilhaFascista } from '../../game/selectors'

function Casa({ preenchida, cor, rotulo, compacto }: {
  preenchida: boolean
  cor: string
  rotulo?: string | null
  compacto?: boolean
}) {
  return (
    <div
      title={rotulo ?? undefined}
      className={[
        'flex flex-1 items-end justify-center border-ink text-center',
        compacto ? 'h-8 border-2 p-0.5 sm:h-11' : 'h-16 border-3 p-1 sm:h-20',
        preenchida ? `${cor} animate-stamp` : 'bg-paper',
      ].join(' ')}
    >
      {rotulo && (
        <span className={[
          'font-bold uppercase leading-none',
          compacto ? 'hidden text-[7px] sm:block' : 'text-[9px] leading-tight',
          preenchida ? 'text-paper' : 'text-ink-soft',
        ].join(' ')}>
          {rotulo}
        </span>
      )}
    </div>
  )
}

/** Trilhas de política + contador de eleições. `compacto` é a versão que cabe no centro da mesa. */
export function Board({ estado, compacto }: { estado: EstadoJogadorDTO; compacto?: boolean }) {
  const poderes = poderesDaTrilhaFascista(estado.jogadores.length)
  const trilha = compacto ? 'border-3 border-ink p-1.5 sm:p-2' : 'retro-box p-3'
  const titulo = compacto ? 'mb-1 font-display text-[9px] sm:text-[10px]' : 'mb-2 font-display text-xs'
  const gap = compacto ? 'gap-1' : 'gap-1.5 sm:gap-2'
  const perigo = estado.eleicoesFracassadas >= 2

  return (
    <div className={`flex flex-col ${compacto ? 'gap-2' : 'gap-4'}`}>
      <div className={`${trilha} bg-liberal-light`}>
        <p className={`${titulo} text-liberal`}>TRILHA LIBERAL</p>
        <div className={`flex ${gap}`}>
          {Array.from({ length: LIBERAIS_PARA_VENCER }, (_, i) => (
            <Casa key={i} compacto={compacto} preenchida={i < estado.liberaisPromulgadas} cor="bg-liberal"
              rotulo={i === LIBERAIS_PARA_VENCER - 1 ? 'vitória' : null} />
          ))}
        </div>
      </div>

      <div className={`${trilha} bg-fascista-light`}>
        <p className={`${titulo} text-fascista`}>TRILHA FASCISTA</p>
        <div className={`flex ${gap}`}>
          {Array.from({ length: FASCISTAS_PARA_VENCER }, (_, i) => {
            const poder = poderes[i]
            return (
              <Casa key={i} compacto={compacto} preenchida={i < estado.fascistasPromulgadas} cor="bg-fascista"
                rotulo={i === FASCISTAS_PARA_VENCER - 1 ? 'vitória' : poder ? PODER[poder] : null} />
            )
          })}
        </div>
        {!compacto && <p className="mt-2 text-[11px]">3+ fascistas: Hitler eleito chanceler vence. 5: veto liberado.</p>}
      </div>

      <div className={`flex flex-wrap items-center ${compacto ? 'justify-center gap-1.5' : 'gap-3'}`}>
        <span className={`font-bold uppercase ${compacto ? 'text-[9px] text-paper' : 'text-xs'}`}>Falhas</span>
        {[1, 2, 3].map((n) => (
          <span key={n}
            className={[
              'rounded-full border-ink',
              compacto ? 'h-3.5 w-3.5 border-2' : 'h-5 w-5 border-3',
              n <= estado.eleicoesFracassadas ? 'bg-mustard' : 'bg-paper',
              perigo && n === 3 ? 'animate-blink' : '',
            ].join(' ')} />
        ))}
        {!compacto && <span className="text-[11px] text-ink-soft">na 3ª, o topo do baralho é promulgado</span>}
        {compacto && perigo && <span className="text-[9px] font-bold uppercase text-mustard">caos à vista</span>}
      </div>
    </div>
  )
}
