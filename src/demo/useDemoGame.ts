import { useEffect, useMemo, useState } from 'react'
import type { GameSocket } from '../api/socket'
import type { FaseDoJogo, PoderExecutivo } from '../api/types'
import { useGame } from '../store/game'
import { LOG_DEMO, PRESIDENTE, montarEstado } from './fixtures'

/**
 * Alimenta a store do jogo com dados falsos, no lugar do socket.
 * As ações enviadas viram toast, para ver o payload que iria ao servidor.
 */
export function useDemoGame() {
  const [fase, setFase] = useState<FaseDoJogo>('ELEICAO_NOMEACAO')
  const [meuId, setMeuId] = useState(PRESIDENTE)
  const [poder, setPoder] = useState<PoderExecutivo>('EXECUCAO')
  const estado = useMemo(() => montarEstado(fase, meuId, poder), [fase, meuId, poder])

  useEffect(() => {
    const g = useGame.getState()
    g.resetar()
    LOG_DEMO.forEach(({ evento, privado }) => g.receberEvento(evento, privado))
    g.setStatus('conectado')
    const socketFalso: Pick<GameSocket, 'enviarAcao'> = {
      enviarAcao: (acao) =>
        useGame.getState().receberErro({ codigo: 'DEMO: ação enviada', mensagem: JSON.stringify(acao) }),
    }
    g.anexarSocket(socketFalso as GameSocket)
    return () => useGame.getState().resetar()
  }, [])

  useEffect(() => {
    const g = useGame.getState()
    g.receberEstado(estado)
    if (fase === 'FIM_DE_JOGO') {
      g.receberEvento({ tipo: 'FimDeJogo', dados: { vencedora: 'LIBERAL', motivo: 'HITLER_EXECUTADO' } }, false)
    } else {
      useGame.setState({ fimDeJogo: null })
    }
  }, [estado, fase])

  return { fase, setFase, meuId, setMeuId, poder, setPoder }
}
