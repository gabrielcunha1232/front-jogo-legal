import { Client, type IMessage, type StompSubscription } from '@stomp/stompjs'
import type { AcaoMensagem, ErroDTO, EstadoJogadorDTO, EventoMensagem } from './types'

export type StatusConexao = 'desconectado' | 'conectando' | 'conectado' | 'reconectando'

export interface SocketHandlers {
  onEstado: (estado: EstadoJogadorDTO) => void
  onEvento: (evento: EventoMensagem, origem: 'publico' | 'privado') => void
  onErro: (erro: ErroDTO) => void
  onStatus: (status: StatusConexao) => void
}

/**
 * Único ponto do frontend que conhece STOMP (espelha o StompEventPublisher do backend).
 *
 * Fluxo:
 *  1. CONNECT com header "token" -> AuthChannelInterceptor define o Principal (id do jogador)
 *  2. SUBSCRIBE no tópico público da sala e nas filas privadas /user/queue/*
 *  3. SEND em /app/sala/{codigo}/estado para ressincronizar (F5, reconexão)
 *  4. SEND em /app/sala/{codigo}/acao para cada jogada
 */
export class GameSocket {
  private readonly client: Client
  private readonly subs: StompSubscription[] = []
  private jaConectouAntes = false

  constructor(
    private readonly codigoSala: string,
    token: string,
    private readonly handlers: SocketHandlers,
  ) {
    const protocolo = window.location.protocol === 'https:' ? 'wss' : 'ws'

    this.client = new Client({
      brokerURL: `${protocolo}://${window.location.host}/ws-secret-hitler`,
      connectHeaders: { token },
      reconnectDelay: 2_000,
      heartbeatIncoming: 10_000,
      heartbeatOutgoing: 10_000,
      debug: import.meta.env.DEV ? (msg) => console.debug('[stomp]', msg) : () => {},
    })

    this.client.onConnect = () => this.aoConectar()
    this.client.onWebSocketClose = () => {
      this.handlers.onStatus(this.jaConectouAntes ? 'reconectando' : 'desconectado')
    }
    this.client.onStompError = (frame) => {
      this.handlers.onErro({ codigo: 'STOMP', mensagem: frame.headers.message ?? 'Erro na conexão' })
    }
  }

  conectar() {
    this.handlers.onStatus('conectando')
    this.client.activate()
  }

  async desconectar() {
    this.subs.splice(0).forEach((s) => s.unsubscribe())
    await this.client.deactivate()
    this.handlers.onStatus('desconectado')
  }

  enviarAcao(acao: AcaoMensagem) {
    this.publicar(`/app/sala/${this.codigoSala}/acao`, acao)
  }

  ressincronizar() {
    this.publicar(`/app/sala/${this.codigoSala}/estado`, {})
  }

  private publicar(destino: string, corpo: unknown) {
    if (!this.client.connected) {
      this.handlers.onErro({ codigo: 'SEM_CONEXAO', mensagem: 'Sem conexão com o servidor. Tentando reconectar…' })
      return
    }
    this.client.publish({ destination: destino, body: JSON.stringify(corpo) })
  }

  private aoConectar() {
    this.jaConectouAntes = true
    this.subs.splice(0)

    const json = <T,>(fn: (dado: T) => void) => (msg: IMessage) => fn(JSON.parse(msg.body) as T)

    this.subs.push(
      this.client.subscribe(`/topic/sala/${this.codigoSala}/publico`,
        json<EventoMensagem>((e) => this.handlers.onEvento(e, 'publico'))),
      this.client.subscribe('/user/queue/eventos',
        json<EventoMensagem>((e) => this.handlers.onEvento(e, 'privado'))),
      this.client.subscribe('/user/queue/estado', json(this.handlers.onEstado)),
      this.client.subscribe('/user/queue/erros', json(this.handlers.onErro)),
    )

    this.handlers.onStatus('conectado')
    // Sempre pedir o estado atual ao (re)conectar: o servidor não reenvia o que perdemos.
    this.ressincronizar()
  }
}
