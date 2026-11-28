import { create } from 'zustand'
import type { GameSocket, StatusConexao } from '../api/socket'
import type {
  AcaoMensagem, ErroDTO, EstadoJogadorDTO, EventoMensagem, Faccao, MotivoVitoria, UUID, Voto,
} from '../api/types'

export interface EntradaLog {
  seq: number
  evento: EventoMensagem
  privado: boolean
}

type PapelRecebido = Extract<EventoMensagem, { tipo: 'PapelDistribuido' }>['dados']

/**
 * Estado da partida no cliente.
 *
 * - `estado` (EstadoJogadorDTO) é a VERDADE: chega inteiro a cada comando e substitui o anterior.
 * - Eventos alimentam o log e guardam o que o DTO não carrega
 *   (resultado de investigação, cartas espiadas, placar de votos, vencedor).
 *   Atenção: esses "segredos" vivem só na memória; um F5 os apaga (ver README, pendências do backend).
 * - Campos "a revelar" (papel, investigação, espiadas) disparam overlays animados e são dispensados pelo jogador.
 */
interface GameState {
  status: StatusConexao
  estado: EstadoJogadorDTO | null
  log: EntradaLog[]
  /** Entradas com seq <= este valor são histórico: não animam (manchetes etc.). */
  historicoAte: number
  investigacoes: Record<UUID, Faccao>
  ultimaVotacao: { votos: Record<UUID, Voto>; aprovada: boolean } | null
  fimDeJogo: { vencedora: Faccao; motivo: MotivoVitoria } | null
  erro: ErroDTO | null
  socket: GameSocket | null

  // a revelar
  papelRecebido: PapelRecebido | null
  investigacaoRecebida: { alvoId: UUID; faccao: Faccao } | null
  cartasEspiadas: Faccao[] | null

  // reações ao servidor
  receberEstado: (e: EstadoJogadorDTO) => void
  receberEvento: (e: EventoMensagem, privado: boolean) => void
  carregarHistorico: (entradas: { evento: EventoMensagem; privado: boolean }[]) => void
  receberErro: (e: ErroDTO) => void
  setStatus: (s: StatusConexao) => void

  // ações locais
  anexarSocket: (s: GameSocket | null) => void
  agir: (acao: AcaoMensagem) => void
  limparErro: () => void
  dispensarPapel: () => void
  dispensarInvestigacao: () => void
  dispensarEspiadas: () => void
  resetar: () => void
}

const inicial = {
  status: 'desconectado' as StatusConexao,
  estado: null,
  log: [],
  historicoAte: 0,
  investigacoes: {},
  ultimaVotacao: null,
  fimDeJogo: null,
  erro: null,
  socket: null,
  papelRecebido: null,
  investigacaoRecebida: null,
  cartasEspiadas: null,
}

let seq = 0

/** Efeito de um evento no estado, sem as revelações animadas. */
function aplicar(s: GameState, evento: EventoMensagem): Partial<GameState> {
  switch (evento.tipo) {
    case 'LealdadeInvestigada':
      return { investigacoes: { ...s.investigacoes, [evento.dados.alvoId]: evento.dados.faccao } }
    case 'VotosRevelados':
      return { ultimaVotacao: evento.dados }
    case 'FimDeJogo':
      return { fimDeJogo: evento.dados }
    default:
      return {}
  }
}

/** Revelações que abrem overlay quando o evento chega ao vivo. */
function revelar(evento: EventoMensagem): Partial<GameState> {
  switch (evento.tipo) {
    case 'PapelDistribuido':
      return { papelRecebido: evento.dados }
    case 'LealdadeInvestigada':
      return { investigacaoRecebida: { alvoId: evento.dados.alvoId, faccao: evento.dados.faccao } }
    case 'CartasEspiadas':
      return { cartasEspiadas: evento.dados.cartas }
    default:
      return {}
  }
}

export const useGame = create<GameState>()((set, get) => ({
  ...inicial,

  receberEstado: (estado) =>
    set((s) => ({
      estado,
      // nova votação começou: o placar antigo não vale mais
      ultimaVotacao: estado.fase === 'ELEICAO_VOTACAO' ? null : s.ultimaVotacao,
    })),

  receberEvento: (evento, privado) =>
    set((s) => ({
      log: [...s.log, { seq: ++seq, evento, privado }].slice(-200),
      ...aplicar(s, evento),
      ...revelar(evento),
    })),

  carregarHistorico: (entradas) =>
    set((s) => {
      let parcial: GameState = s
      const log = [...s.log]
      for (const { evento, privado } of entradas) {
        parcial = { ...parcial, ...aplicar(parcial, evento) }
        log.push({ seq: ++seq, evento, privado })
      }
      return { ...parcial, log: log.slice(-200), historicoAte: seq }
    }),

  receberErro: (erro) => set({ erro }),
  setStatus: (status) => set({ status }),

  anexarSocket: (socket) => set({ socket }),
  agir: (acao) => {
    set({ erro: null })
    get().socket?.enviarAcao(acao)
  },
  limparErro: () => set({ erro: null }),
  dispensarPapel: () => set({ papelRecebido: null }),
  dispensarInvestigacao: () => set({ investigacaoRecebida: null }),
  dispensarEspiadas: () => set({ cartasEspiadas: null }),
  resetar: () => set({ ...inicial, historicoAte: seq }),
}))
