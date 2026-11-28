import { beforeEach, describe, expect, it } from 'vitest'
import type { EstadoJogadorDTO } from '../api/types'
import { useGame } from './game'

const estadoBase = (fase: EstadoJogadorDTO['fase']): EstadoJogadorDTO => ({
  meuId: 'a', codigoSala: 'ABCDE', fase, anfitriaoId: 'a', jogadores: [],
  presidenteId: null, chancelerId: null, liberaisPromulgadas: 0, fascistasPromulgadas: 0,
  eleicoesFracassadas: 0, poderPendente: 'NENHUM', vetoDisponivel: false,
  minhaFaccao: 'LIBERAL', souHitler: false, aliadosVisiveis: [], minhasCartas: [],
})

describe('useGame', () => {
  beforeEach(() => useGame.getState().resetar())

  it('guarda o resultado de investigação recebido em evento privado', () => {
    useGame.getState().receberEvento(
      { tipo: 'LealdadeInvestigada', dados: { destinatarioId: 'a', alvoId: 'b', faccao: 'FASCISTA' } }, true)
    expect(useGame.getState().investigacoes).toEqual({ b: 'FASCISTA' })
    expect(useGame.getState().log).toHaveLength(1)
  })

  it('registra o fim de jogo', () => {
    useGame.getState().receberEvento({ tipo: 'FimDeJogo', dados: { vencedora: 'LIBERAL', motivo: 'HITLER_EXECUTADO' } }, false)
    expect(useGame.getState().fimDeJogo?.vencedora).toBe('LIBERAL')
  })

  it('limpa o placar de votos quando uma nova votação começa', () => {
    const g = useGame.getState()
    g.receberEvento({ tipo: 'VotosRevelados', dados: { votos: { a: 'SIM' }, aprovada: true } }, false)
    g.receberEstado(estadoBase('SESSAO_LEGISLATIVA_PRESIDENTE'))
    expect(useGame.getState().ultimaVotacao).not.toBeNull()
    g.receberEstado(estadoBase('ELEICAO_VOTACAO'))
    expect(useGame.getState().ultimaVotacao).toBeNull()
  })
})
