import type { EstadoJogadorDTO } from '../../api/types'
import { PODER } from '../../game/labels'
import { FASCISTAS_PARA_VENCER, LIBERAIS_PARA_VENCER, poderesDaTrilhaFascista } from '../../game/selectors'

function Casa({ preenchida, cor, rotulo }: { preenchida: boolean; cor: string; rotulo?: string | null }) {
  return (
    <div
      className={[
        'flex h-16 flex-1 items-end justify-center border-3 border-ink p-1 text-center sm:h-20',
        preenchida ? `${cor} animate-stamp` : 'bg-paper',
      ].join(' ')}
    >
      {rotulo && (
        <span className={`text-[9px] font-bold uppercase leading-tight ${preenchida ? 'text-paper' : 'text-ink-soft'}`}>
          {rotulo}
        </span>
      )}
    </div>
  )
}

export function Board({ estado }: { estado: EstadoJogadorDTO }) {
  const poderes = poderesDaTrilhaFascista(estado.jogadores.length)

  return (
    <div className="flex flex-col gap-4">
      <div className="retro-box bg-liberal-light p-3">
        <p className="mb-2 font-display text-xs text-liberal">TRILHA LIBERAL</p>
        <div className="flex gap-1.5 sm:gap-2">
          {Array.from({ length: LIBERAIS_PARA_VENCER }, (_, i) => (
            <Casa key={i} preenchida={i < estado.liberaisPromulgadas} cor="bg-liberal"
              rotulo={i === LIBERAIS_PARA_VENCER - 1 ? 'vitória' : null} />
          ))}
        </div>
      </div>

      <div className="retro-box bg-fascista-light p-3">
        <p className="mb-2 font-display text-xs text-fascista">TRILHA FASCISTA</p>
        <div className="flex gap-1.5 sm:gap-2">
          {Array.from({ length: FASCISTAS_PARA_VENCER }, (_, i) => {
            const poder = poderes[i]
            return (
              <Casa key={i} preenchida={i < estado.fascistasPromulgadas} cor="bg-fascista"
                rotulo={i === FASCISTAS_PARA_VENCER - 1 ? 'vitória' : poder ? PODER[poder] : null} />
            )
          })}
        </div>
        <p className="mt-2 text-[11px]">3+ fascistas: Hitler eleito chanceler vence. 5: veto liberado.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-bold uppercase">Eleições fracassadas</span>
        {[1, 2, 3].map((n) => (
          <span key={n}
            className={`h-5 w-5 rounded-full border-3 border-ink ${n <= estado.eleicoesFracassadas ? 'bg-mustard' : 'bg-paper'}`} />
        ))}
        <span className="text-[11px] text-ink-soft">na 3ª, o topo do baralho é promulgado</span>
      </div>
    </div>
  )
}
