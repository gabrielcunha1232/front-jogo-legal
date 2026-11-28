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

/**
 * Estado da partida no cliente.
 *
 * - `estado` (EstadoJogadorDTO) é a VERDADE: chega inteiro a cada comando e substitui o anterior.
 * - Eventos alimentam o log e guardam o que o DTO não carrega
 *   (resultado de investigação, cartas espiadas, placar de votos, vencedor).
 *   Atenção: esses "segredos" vivem só na memória; um F5 os apaga (ver README, pendências do backend).
 */
interface GameState {
  status: StatusConexao
  estado: EstadoJogadorDTO | null
  log: EntradaLog[]
  investigacoes: Record<UUID, Faccao>
  cartasEspiadas: Faccao[] | null
  ultimaVotacao: { votos: Record<UUID, Voto>; aprovada: boolean } | null
  fimDeJogo: { vencedora: Faccao; motivo: MotivoVitoria } | null
  erro: ErroDTO | null
  socket: GameSocket | null

  // reações ao servidor
  receberEstado: (e: EstadoJogadorDTO) => void
  receberEvento: (e: EventoMensagem, privado: boolean) => void
  receberErro: (e: ErroDTO) => void
  setStatus: (s: StatusConexao) => void

  // ações locais
  anexarSocket: (s: GameSocket | null) => void
  agir: (acao: AcaoMensagem) => void
  limparErro: () => void
  dispensarEspiadas: () => void
  resetar: () => void
}

const inicial = {
  status: 'desconectado' as StatusConexao,
  estado: null,
  log: [],
  investigacoes: {},
  cartasEspiadas: null,
  ultimaVotacao: null,
  fimDeJogo: null,
  erro: null,
  socket: null,
}

let seq = 0

export const useGame = create<GameState>()((set, get) => ({
  ...inicial,

  receberEstado: (estado) =>
    set((s) => ({
      estado,
      // nova votação começou: o placar antigo não vale mais
      ultimaVotacao: estado.fase === 'ELEICAO_VOTACAO' ? null : s.ultimaVotacao,
    })),

  receberEvento: (evento, privado) =>
    set((s) => {
      const log = [...s.log, { seq: ++seq, evento, privado }].slice(-200)
      switch (evento.tipo) {
        case 'LealdadeInvestigada':
          return { log, investigacoes: { ...s.investigacoes, [evento.dados.alvoId]: evento.dados.faccao } }
        case 'CartasEspiadas':
          return { log, cartasEspiadas: evento.dados.cartas }
        case 'VotosRevelados':
          return { log, ultimaVotacao: evento.dados }
        case 'FimDeJogo':
          return { log, fimDeJogo: evento.dados }
        default:
          return { log }
      }
    }),

  receberErro: (erro) => set({ erro }),
  setStatus: (status) => set({ status }),

  anexarSocket: (socket) => set({ socket }),
  agir: (acao) => {
    set({ erro: null })
    get().socket?.enviarAcao(acao)
  },
  limparErro: () => set({ erro: null }),
  dispensarEspiadas: () => set({ cartasEspiadas: null }),
  resetar: () => set(inicial),
}))
