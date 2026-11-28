import { CardBack } from './CardBack'
import type { TamanhoCarta } from './tamanhos'

/** Spinner temático: três versos sendo embaralhados em cima do monte. */
export function DeckShuffle({ tamanho = 'm', legenda }: { tamanho?: TamanhoCarta; legenda?: string }) {
  return (
    <div className="flex flex-col items-center gap-6" role="status" aria-label={legenda ?? 'Embaralhando'}>
      <div className="relative">
        {/* monte fixo embaixo */}
        <div className="translate-x-1 translate-y-1 opacity-60"><CardBack tamanho={tamanho} /></div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="animate-shuffle absolute inset-0" style={{ animationDelay: `${i * 160}ms` }}>
            <CardBack tamanho={tamanho} />
          </div>
        ))}
      </div>
      {legenda && (
        <p className="font-display text-sm uppercase tracking-widest">
          {legenda}<span className="animate-blink">…</span>
        </p>
      )}
    </div>
  )
}
