import type { Voto } from '../../../api/types'
import { FlipCard } from '../cards/FlipCard'

const BASE = 'flex h-10 w-7 items-center justify-center border-2 border-ink shadow-hard-sm sm:h-12 sm:w-9'

/** Cédula na mesa: cai virada quando o jogador vota; vira junto com as outras na revelação. */
export function Ballot({ voto, atraso }: { voto: Voto | undefined; atraso: number }) {
  return (
    <div className="animate-deal">
      <FlipCard
        revelada={!!voto}
        atraso={atraso}
        verso={
          <div className={`${BASE} bg-ink`}>
            <span className="h-2.5 w-2.5 rotate-45 border-2 border-mustard" />
          </div>
        }
        frente={
          <div className={`${BASE} ${voto === 'SIM' ? 'bg-paper text-ink' : 'bg-ink text-paper'}`}>
            <span className="font-display text-[8px] sm:text-[10px]">{voto === 'SIM' ? 'JA!' : 'NEIN'}</span>
          </div>
        }
      />
    </div>
  )
}
