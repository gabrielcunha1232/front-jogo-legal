export type TamanhoCarta = 'p' | 'm' | 'g'

/** Proporção fixa de carta de baralho (~2:3) nos três tamanhos. */
export const TAMANHO: Record<TamanhoCarta, string> = {
  p: 'h-24 w-16 p-1.5',
  m: 'h-44 w-28 p-3',
  // no celular, 3 cartas 'g' cabem lado a lado em 320px
  g: 'h-36 w-24 p-2 sm:h-64 sm:w-44 sm:p-4',
}

export const ICONE: Record<TamanhoCarta, string> = {
  p: 'h-8 w-8',
  m: 'h-14 w-14',
  g: 'h-10 w-10 sm:h-20 sm:w-20',
}

export const TEXTO: Record<TamanhoCarta, { topo: string; nome: string }> = {
  p: { topo: 'text-[8px]', nome: 'text-[9px]' },
  m: { topo: 'text-[11px]', nome: 'text-sm' },
  g: { topo: 'text-[9px] sm:text-xs', nome: 'text-xs sm:text-lg' },
}
