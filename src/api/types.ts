// Espelho dos contratos do backend (com.secret.blefegame).
// Mantenha este arquivo em sincronia com os records Java: ele é a "fronteira" entre os dois mundos.

export type UUID = string

// ---------- domain ----------
export type Faccao = 'LIBERAL' | 'FASCISTA'
export type Voto = 'SIM' | 'NAO'

export type FaseDoJogo =
  | 'AGUARDANDO_JOGADORES'
  | 'DISTRIBUICAO_PAPEIS'
  | 'ELEICAO_NOMEACAO'
  | 'ELEICAO_VOTACAO'
  | 'SESSAO_LEGISLATIVA_PRESIDENTE'
  | 'SESSAO_LEGISLATIVA_CHANCELER'
  | 'DECISAO_VETO_PRESIDENTE'
  | 'ACAO_EXECUTIVA'
  | 'FIM_DE_JOGO'

export type PoderExecutivo =
  | 'NENHUM'
  | 'INVESTIGAR_LEALDADE'
  | 'ELEICAO_ESPECIAL'
  | 'ESPIAR_BARALHO'
  | 'EXECUCAO'

export type MotivoVitoria =
  | 'POLITICAS_LIBERAIS'
  | 'POLITICAS_FASCISTAS'
  | 'HITLER_EXECUTADO'
  | 'HITLER_ELEITO'

// ---------- REST (infra.rest.dto) ----------
export interface CredencialResponse {
  codigoSala: string
  jogadorId: UUID
  token: string
}

export interface ErroDTO {
  codigo: 'SALA_NAO_ENCONTRADA' | 'ACAO_INVALIDA' | 'REQUISICAO_INVALIDA' | 'ERRO_INTERNO' | string
  mensagem: string
}

// ---------- projeção por jogador (projector.dto) ----------
export interface JogadorDTO {
  id: UUID
  nome: string
  vivo: boolean
  ehPresidente: boolean
  ehChanceler: boolean
  jaVotou: boolean
}

export interface EstadoJogadorDTO {
  meuId: UUID
  codigoSala: string
  fase: FaseDoJogo
  anfitriaoId: UUID
  jogadores: JogadorDTO[]
  presidenteId: UUID | null
  chancelerId: UUID | null
  liberaisPromulgadas: number
  fascistasPromulgadas: number
  eleicoesFracassadas: number
  poderPendente: PoderExecutivo
  vetoDisponivel: boolean
  // só o próprio jogador vê
  minhaFaccao: Faccao | null
  souHitler: boolean
  aliadosVisiveis: UUID[]
  minhasCartas: Faccao[]
}

// ---------- STOMP: cliente -> servidor (infra.websocket.dto.AcaoMensagem) ----------
export type AcaoMensagem =
  | { tipo: 'INICIAR' }
  | { tipo: 'NOMEAR_CHANCELER'; alvoId: UUID }
  | { tipo: 'VOTAR'; voto: Voto }
  | { tipo: 'DESCARTAR'; indice: number }
  | { tipo: 'PROMULGAR'; indice: number }
  | { tipo: 'PROPOR_VETO' }
  | { tipo: 'DECIDIR_VETO'; aceitar: boolean }
  | { tipo: 'INVESTIGAR'; alvoId: UUID }
  | { tipo: 'ELEICAO_ESPECIAL'; alvoId: UUID }
  | { tipo: 'ESPIAR' }
  | { tipo: 'EXECUTAR'; alvoId: UUID }

// ---------- STOMP: servidor -> cliente (domain.evento, envelopado por EventoMensagem) ----------
// O "tipo" é o nome simples da classe Java (evento.getClass().getSimpleName()).
interface EventosPublicos {
  JogadorEntrou: { jogadorId: UUID; nome: string; totalInscritos: number }
  PartidaIniciada: { totalJogadores: number; primeiroPresidenteId: UUID; ordemDosJogadores: UUID[] }
  ChancelerNomeado: { presidenteId: UUID; candidatoId: UUID }
  VotoRegistrado: { jogadorId: UUID; totalVotosComputados: number; votantesEsperados: number }
  VotosRevelados: { votos: Record<UUID, Voto>; aprovada: boolean }
  GovernoEleito: { presidenteId: UUID; chancelerId: UUID }
  EleicaoRejeitada: { proximoPresidenteId: UUID; eleicoesFracassadasSeguidas: number }
  FimDeJogo: { vencedora: Faccao; motivo: MotivoVitoria }
  PoliticaPromulgada: { politica: Faccao; porCaos: boolean; liberaisNoTabuleiro: number; fascistasNoTabuleiro: number }
  VetoProposto: { chancelerId: UUID }
  VetoDecidido: { presidenteId: UUID; aceito: boolean }
  PoderExecutivoLiberado: { poder: PoderExecutivo; presidenteId: UUID }
  NovoPresidente: { presidenteId: UUID }
  JogadorInvestigado: { presidenteId: UUID; alvoId: UUID }
  EleicaoEspecialConvocada: { presidenteQueConvocouId: UUID; novoPresidenteId: UUID }
  BaralhoEspiado: { presidenteId: UUID }
  JogadorExecutado: { presidenteId: UUID; alvoId: UUID }
}

interface EventosPrivados {
  PapelDistribuido: { destinatarioId: UUID; faccao: Faccao; ehHitler: boolean; aliadosVisiveis: UUID[] }
  CartasDoPresidente: { destinatarioId: UUID; cartas: Faccao[] }
  CartasDoChanceler: { destinatarioId: UUID; cartas: Faccao[] }
  LealdadeInvestigada: { destinatarioId: UUID; alvoId: UUID; faccao: Faccao }
  CartasEspiadas: { destinatarioId: UUID; cartas: Faccao[] }
}

type Envelope<M> = { [K in keyof M]: { tipo: K; dados: M[K] } }[keyof M]

export type EventoPublico = Envelope<EventosPublicos>
export type EventoPrivado = Envelope<EventosPrivados>
export type EventoMensagem = EventoPublico | EventoPrivado
export type TipoEvento = EventoMensagem['tipo']
