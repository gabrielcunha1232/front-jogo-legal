import { useEffect, useState } from 'react'

/** Respeita "reduzir movimento" do sistema: as esperas encenadas viram zero. */
function reduzirMovimento() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export const duracao = (ms: number) => (reduzirMovimento() ? 0 : ms)

/** Duração das animações de saída de carta (casa com --animate-discard/pass/enact). */
export const SAIDA_MS = 520

/**
 * Avança por etapas encenadas no tempo, ex.: ['embaralhando', 'pronto'] com [1600].
 * Reinicia quando o componente remonta (cada nova sessão legislativa).
 */
export function useEtapas<T extends string>(etapas: readonly T[], duracoes: readonly number[]): T {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (i >= etapas.length - 1) return
    const t = setTimeout(() => setI((n) => n + 1), duracao(duracoes[i] ?? 0))
    return () => clearTimeout(t)
  }, [i, etapas.length, duracoes])

  return etapas[i]
}
