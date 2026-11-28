import type { CSSProperties } from 'react'

/**
 * Posições ao redor da mesa oval, em % do container (responsivo de graça).
 * O lugar `meu` fica sempre embaixo (90°), e a rotação segue no sentido horário.
 */
const RAIO_X = 44
const RAIO_Y = 43

/** Distância relativa ao centro: 1 = cadeira; ~0.72 = na borda da mesa, na frente da cadeira. */
export const NA_CADEIRA = 1
export const NA_FRENTE = 0.7

export function posicaoNaMesa(indice: number, total: number, meuIndice: number, raio = NA_CADEIRA): CSSProperties {
  const angulo = Math.PI / 2 + ((indice - Math.max(meuIndice, 0)) * 2 * Math.PI) / Math.max(total, 1)
  return {
    left: `${50 + RAIO_X * raio * Math.cos(angulo)}%`,
    top: `${50 + RAIO_Y * raio * Math.sin(angulo)}%`,
  }
}
