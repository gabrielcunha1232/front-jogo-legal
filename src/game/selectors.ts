import type { EstadoJogadorDTO, JogadorDTO, UUID } from '../api/types'

export const MIN_JOGADORES = 5
export const MAX_JOGADORES = 10
export const LIBERAIS_PARA_VENCER = 5
export const FASCISTAS_PARA_VENCER = 6

export function nomeDe(estado: EstadoJogadorDTO | null, id: UUID | null | undefined): string {
  if (!estado || !id) return '?'
  return estado.jogadores.find((j) => j.id === id)?.nome ?? '?'
}

export function papeis(estado: EstadoJogadorDTO) {
  const eu = estado.jogadores.find((j) => j.id === estado.meuId)
  return {
    eu,
    souAnfitriao: estado.anfitriaoId === estado.meuId,
    souPresidente: estado.presidenteId === estado.meuId,
    souChanceler: estado.chancelerId === estado.meuId,
    estouVivo: eu?.vivo ?? false,
  }
}

/**
 * Candidatos a chanceler que o cliente consegue filtrar sozinho.
 * O limite de mandato (governo anterior) NÃO está no DTO, então o servidor
 * ainda pode recusar alguém daqui: a mensagem chega em /user/queue/erros.
 */
export function candidatosAChanceler(estado: EstadoJogadorDTO): JogadorDTO[] {
  return estado.jogadores.filter((j) => j.vivo && j.id !== estado.presidenteId)
}

/** Alvos de poderes executivos: vivos e diferentes do presidente. */
export function alvosDePoder(estado: EstadoJogadorDTO): JogadorDTO[] {
  return estado.jogadores.filter((j) => j.vivo && j.id !== estado.presidenteId)
}

/** Casas da trilha fascista com poder, conforme o nº de jogadores (espelha Tabuleiro.poderDaCasaFascista). */
export function poderesDaTrilhaFascista(totalJogadores: number) {
  if (totalJogadores <= 6) return [null, null, 'ESPIAR_BARALHO', 'EXECUCAO', 'EXECUCAO', null] as const
  if (totalJogadores <= 8) return [null, 'INVESTIGAR_LEALDADE', 'ELEICAO_ESPECIAL', 'EXECUCAO', 'EXECUCAO', null] as const
  return ['INVESTIGAR_LEALDADE', 'INVESTIGAR_LEALDADE', 'ELEICAO_ESPECIAL', 'EXECUCAO', 'EXECUCAO', null] as const
}
