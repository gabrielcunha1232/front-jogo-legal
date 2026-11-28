import { Logo } from '../ui/Logo'

export function HomeHero() {
  return (
    <header>
      <p className="text-xs font-bold uppercase tracking-[0.3em]">Jogo de dedução social · 5 a 10 jogadores</p>
      <h1><Logo className="text-6xl sm:text-8xl" /></h1>
      <div className="mt-3 flex h-3 max-w-xs" aria-hidden>
        <span className="flex-1 bg-liberal" />
        <span className="flex-1 bg-mustard" />
        <span className="flex-1 bg-fascista" />
      </div>
    </header>
  )
}
