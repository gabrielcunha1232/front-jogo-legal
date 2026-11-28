import type { ReactNode } from 'react'

/**
 * Modo foco: cobre a mesa quando é a vez do jogador num momento privado.
 * Sobram só o título, as cartas e os botões, sem distração nem olhares do vizinho.
 */
export function Stage({
  titulo, subtitulo, children, rodape, selo = 'só você vê isto', camada = 'acao',
}: {
  titulo: string
  subtitulo?: ReactNode
  children: ReactNode
  rodape?: ReactNode
  selo?: string
  /** 'revelacao' fica acima do palco de ação (ex.: resultado de investigação). */
  camada?: 'acao' | 'revelacao'
}) {
  return (
    <div role="dialog" aria-modal="true" aria-label={titulo}
      className={`stage-bg animate-stage-in fixed inset-0 overflow-y-auto overflow-x-hidden text-paper
        ${camada === 'acao' ? 'z-30' : 'z-40'}`}>
      <div className="mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center gap-8 px-4 py-10 text-center">
        <header className="flex flex-col items-center gap-2">
          {selo && (
            <span className="border-2 border-mustard px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.3em] text-mustard">
              {selo}
            </span>
          )}
          <h2 className="font-display text-3xl sm:text-4xl">{titulo}</h2>
          {subtitulo && <p className="max-w-md text-sm text-paper/80">{subtitulo}</p>}
        </header>

        <div className="flex w-full flex-col items-center">{children}</div>

        {rodape && <footer className="flex flex-wrap items-center justify-center gap-3">{rodape}</footer>}
      </div>
    </div>
  )
}
