import type { EstadoJogadorDTO, EventoMensagem, FaseDoJogo, MotivoVitoria, PoderExecutivo } from '../api/types'
import { nomeDe } from './selectors'

export const FASE: Record<FaseDoJogo, string> = {
  AGUARDANDO_JOGADORES: 'Aguardando jogadores',
  DISTRIBUICAO_PAPEIS: 'Distribuindo papéis',
  ELEICAO_NOMEACAO: 'Nomeação',
  ELEICAO_VOTACAO: 'Votação',
  SESSAO_LEGISLATIVA_PRESIDENTE: 'Sessão: presidente',
  SESSAO_LEGISLATIVA_CHANCELER: 'Sessão: chanceler',
  DECISAO_VETO_PRESIDENTE: 'Veto em análise',
  ACAO_EXECUTIVA: 'Ação executiva',
  FIM_DE_JOGO: 'Fim de jogo',
}

export const PODER: Record<PoderExecutivo, string> = {
  NENHUM: '—',
  INVESTIGAR_LEALDADE: 'Investigar',
  ELEICAO_ESPECIAL: 'Eleição especial',
  ESPIAR_BARALHO: 'Espiar baralho',
  EXECUCAO: 'Execução',
}

export const MOTIVO: Record<MotivoVitoria, string> = {
  POLITICAS_LIBERAIS: 'Cinco políticas liberais promulgadas.',
  POLITICAS_FASCISTAS: 'Seis políticas fascistas promulgadas.',
  HITLER_EXECUTADO: 'Hitler foi executado.',
  HITLER_ELEITO: 'Hitler foi eleito chanceler.',
}

export type Tom = 'neutro' | 'liberal' | 'fascista' | 'alerta' | 'segredo'

/** Texto curto para o diário da partida. Nomes resolvidos com o estado atual. */
export function descreverEvento(ev: EventoMensagem, estado: EstadoJogadorDTO | null): { texto: string; tom: Tom } {
  const n = (id: string) => nomeDe(estado, id)
  switch (ev.tipo) {
    case 'JogadorEntrou':
      return { texto: `${ev.dados.nome} entrou (${ev.dados.totalInscritos})`, tom: 'neutro' }
    case 'PartidaIniciada':
      return { texto: `Partida iniciada com ${ev.dados.totalJogadores} jogadores`, tom: 'alerta' }
    case 'ChancelerNomeado':
      return { texto: `${n(ev.dados.presidenteId)} nomeou ${n(ev.dados.candidatoId)} chanceler`, tom: 'neutro' }
    case 'VotoRegistrado':
      return { texto: `Voto registrado (${ev.dados.totalVotosComputados}/${ev.dados.votantesEsperados})`, tom: 'neutro' }
    case 'VotosRevelados':
      return { texto: ev.dados.aprovada ? 'Governo aprovado!' : 'Governo rejeitado.', tom: ev.dados.aprovada ? 'liberal' : 'alerta' }
    case 'GovernoEleito':
      return { texto: `Governo: ${n(ev.dados.presidenteId)} + ${n(ev.dados.chancelerId)}`, tom: 'neutro' }
    case 'EleicaoRejeitada':
      return { texto: `Eleição fracassada (${ev.dados.eleicoesFracassadasSeguidas}/3)`, tom: 'alerta' }
    case 'PoliticaPromulgada':
      return {
        texto: `Política ${ev.dados.politica === 'LIBERAL' ? 'liberal' : 'fascista'} promulgada${ev.dados.porCaos ? ' pelo caos' : ''}`,
        tom: ev.dados.politica === 'LIBERAL' ? 'liberal' : 'fascista',
      }
    case 'VetoProposto':
      return { texto: `${n(ev.dados.chancelerId)} propôs veto`, tom: 'alerta' }
    case 'VetoDecidido':
      return { texto: ev.dados.aceito ? 'Veto aceito: agenda descartada' : 'Veto recusado', tom: 'alerta' }
    case 'PoderExecutivoLiberado':
      return { texto: `Poder liberado: ${PODER[ev.dados.poder]}`, tom: 'fascista' }
    case 'NovoPresidente':
      return { texto: `${n(ev.dados.presidenteId)} é o novo presidente`, tom: 'neutro' }
    case 'JogadorInvestigado':
      return { texto: `${n(ev.dados.presidenteId)} investigou ${n(ev.dados.alvoId)}`, tom: 'fascista' }
    case 'EleicaoEspecialConvocada':
      return { texto: `Eleição especial: ${n(ev.dados.novoPresidenteId)} assume`, tom: 'fascista' }
    case 'BaralhoEspiado':
      return { texto: `${n(ev.dados.presidenteId)} espiou o baralho`, tom: 'fascista' }
    case 'JogadorExecutado':
      return { texto: `${n(ev.dados.alvoId)} foi executado`, tom: 'fascista' }
    case 'FimDeJogo':
      return { texto: `Vitória ${ev.dados.vencedora === 'LIBERAL' ? 'liberal' : 'fascista'}!`, tom: ev.dados.vencedora === 'LIBERAL' ? 'liberal' : 'fascista' }
    // privados
    case 'PapelDistribuido':
      return { texto: 'Você recebeu seu papel secreto', tom: 'segredo' }
    case 'CartasDoPresidente':
      return { texto: 'Você comprou 3 políticas', tom: 'segredo' }
    case 'CartasDoChanceler':
      return { texto: 'Você recebeu 2 políticas', tom: 'segredo' }
    case 'LealdadeInvestigada':
      return { texto: `${n(ev.dados.alvoId)} é ${ev.dados.faccao === 'LIBERAL' ? 'LIBERAL' : 'FASCISTA'}`, tom: 'segredo' }
    case 'CartasEspiadas':
      return { texto: `Topo do baralho: ${ev.dados.cartas.map((c) => c[0]).join(' ')}`, tom: 'segredo' }
  }
}
