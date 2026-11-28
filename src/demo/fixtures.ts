import type { EstadoJogadorDTO, EventoMensagem, FaseDoJogo, PoderExecutivo } from '../api/types'

/** Mesa falsa de 7 jogadores para a rota /demo. */
export const NOMES = ['Ana', 'Bruno', 'Carla', 'Davi', 'Elis', 'Fábio', 'Gabi']
export const IDS = NOMES.map((_, i) => `00000000-0000-0000-0000-00000000000${i}`)
export const PRESIDENTE = IDS[0]
export const CODIGO_DEMO = 'DEMO7'

const FASCISTAS = [IDS[1], IDS[4]]
const HITLER = IDS[5]
const EXECUTADO = 6

export const FASES_DEMO: FaseDoJogo[] = [
  'AGUARDANDO_JOGADORES', 'ELEICAO_NOMEACAO', 'ELEICAO_VOTACAO', 'SESSAO_LEGISLATIVA_PRESIDENTE',
  'SESSAO_LEGISLATIVA_CHANCELER', 'DECISAO_VETO_PRESIDENTE', 'ACAO_EXECUTIVA', 'FIM_DE_JOGO',
]

export const PODERES_DEMO: Exclude<PoderExecutivo, 'NENHUM'>[] = [
  'INVESTIGAR_LEALDADE', 'ELEICAO_ESPECIAL', 'ESPIAR_BARALHO', 'EXECUCAO',
]

/** `rodada` gira a presidência pela mesa (pula o executado); o chanceler é quem senta duas cadeiras depois. */
export function montarEstado(fase: FaseDoJogo, meuId: string, poder: PoderExecutivo, rodada = 0): EstadoJogadorDTO {
  const vivos = IDS.filter((_, i) => i !== EXECUTADO)
  const PRESIDENTE = vivos[rodada % vivos.length]
  const CHANCELER = vivos[(rodada + 2) % vivos.length]
  const iniciou = fase !== 'AGUARDANDO_JOGADORES'
  const souFascistaComum = FASCISTAS.includes(meuId)
  const temChanceler = !['AGUARDANDO_JOGADORES', 'ELEICAO_NOMEACAO'].includes(fase)

  return {
    meuId,
    codigoSala: CODIGO_DEMO,
    fase,
    anfitriaoId: IDS[0],
    jogadores: NOMES.map((nome, i) => ({
      id: IDS[i],
      nome,
      vivo: !(iniciou && i === EXECUTADO),
      ehPresidente: iniciou && IDS[i] === PRESIDENTE,
      ehChanceler: temChanceler && IDS[i] === CHANCELER,
      jaVotou: fase === 'ELEICAO_VOTACAO' && i % 2 === 1,
    })),
    presidenteId: iniciou ? PRESIDENTE : null,
    chancelerId: temChanceler ? CHANCELER : null,
    liberaisPromulgadas: iniciou ? 2 : 0,
    fascistasPromulgadas: iniciou ? 3 : 0,
    eleicoesFracassadas: iniciou ? 1 : 0,
    poderPendente: fase === 'ACAO_EXECUTIVA' ? poder : 'NENHUM',
    vetoDisponivel: fase === 'SESSAO_LEGISLATIVA_CHANCELER',
    minhaFaccao: !iniciou ? null : souFascistaComum || meuId === HITLER ? 'FASCISTA' : 'LIBERAL',
    souHitler: iniciou && meuId === HITLER,
    aliadosVisiveis: iniciou && souFascistaComum ? [...FASCISTAS, HITLER].filter((id) => id !== meuId) : [],
    minhasCartas:
      fase === 'SESSAO_LEGISLATIVA_PRESIDENTE' && meuId === PRESIDENTE ? ['FASCISTA', 'LIBERAL', 'FASCISTA']
        : fase === 'SESSAO_LEGISLATIVA_CHANCELER' && meuId === CHANCELER ? ['LIBERAL', 'FASCISTA']
        : [],
  }
}

export const LOG_DEMO: { evento: EventoMensagem; privado: boolean }[] = [
  { privado: false, evento: { tipo: 'PartidaIniciada', dados: { totalJogadores: 7, primeiroPresidenteId: IDS[3], ordemDosJogadores: IDS } } },
  { privado: true, evento: { tipo: 'PapelDistribuido', dados: { destinatarioId: IDS[0], faccao: 'LIBERAL', ehHitler: false, aliadosVisiveis: [] } } },
  { privado: false, evento: { tipo: 'ChancelerNomeado', dados: { presidenteId: IDS[3], candidatoId: IDS[4] } } },
  { privado: false, evento: { tipo: 'VotosRevelados', dados: { votos: Object.fromEntries(IDS.map((id, i) => [id, i % 3 ? 'SIM' : 'NAO'])), aprovada: true } } },
  { privado: false, evento: { tipo: 'PoliticaPromulgada', dados: { politica: 'FASCISTA', porCaos: false, liberaisNoTabuleiro: 2, fascistasNoTabuleiro: 3 } } },
  { privado: false, evento: { tipo: 'JogadorExecutado', dados: { presidenteId: IDS[3], alvoId: IDS[EXECUTADO] } } },
  { privado: false, evento: { tipo: 'EleicaoRejeitada', dados: { proximoPresidenteId: IDS[0], eleicoesFracassadasSeguidas: 1 } } },
  { privado: false, evento: { tipo: 'NovoPresidente', dados: { presidenteId: IDS[0] } } },
  { privado: true, evento: { tipo: 'LealdadeInvestigada', dados: { destinatarioId: PRESIDENTE, alvoId: IDS[4], faccao: 'FASCISTA' } } },
]
