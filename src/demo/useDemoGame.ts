import { useEffect, useMemo, useState } from 'react'
import type { GameSocket } from '../api/socket'
import type { FaseDoJogo, PoderExecutivo } from '../api/types'
import { useGame } from '../store/game'
import { IDS, LOG_DEMO, montarEstado } from './fixtures'
import { ACAO_PASSAR_PRESIDENCIA, ACAO_REVELAR_VOTOS, GATILHOS, votosRevelados } from './gatilhos'

/**
 * Alimenta a store do jogo com dados falsos, no lugar do socket.
 * As ações enviadas viram toast, para ver o payload que iria ao servidor.
 */
export function useDemoGame() {
  const [fase, setFase] = useState<FaseDoJogo>('ELEICAO_NOMEACAO')
  // começa como espectador (Davi) para a mesa aparecer; troque para Ana para ver o palco do presidente
  const [meuId, setMeuId] = useState(IDS[3])
  const [poder, setPoder] = useState<PoderExecutivo>('EXECUCAO')
  const [rodada, setRodada] = useState(0)
  const estado = useMemo(() => montarEstado(fase, meuId, poder, rodada), [fase, meuId, poder, rodada])

  useEffect(() => {
    const g = useGame.getState()
    g.resetar()
    g.carregarHistorico(LOG_DEMO) // histórico: entra no diário sem disparar animações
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

  const disparar = (nome: string) => {
    if (nome === ACAO_PASSAR_PRESIDENCIA) return setRodada((r) => r + 1)
    if (nome === ACAO_REVELAR_VOTOS) {
      // a revelação acontece quando a votação termina: evento + mudança de fase
      useGame.getState().receberEvento(votosRevelados(), false)
      return setFase('SESSAO_LEGISLATIVA_PRESIDENTE')
    }
    const g = GATILHOS[nome]
    if (g) useGame.getState().receberEvento(g.evento, g.privado)
  }

  return { fase, setFase, meuId, setMeuId, poder, setPoder, disparar }
}
