import { useEffect } from 'react'
import { GameSocket } from '../api/socket'
import type { CredencialResponse } from '../api/types'
import { useGame } from '../store/game'

/** Abre a conexão STOMP da sala enquanto o componente estiver montado. */
export function useGameConnection(credencial: CredencialResponse | undefined) {
  useEffect(() => {
    if (!credencial) return

    const g = useGame.getState()
    g.resetar()

    const socket = new GameSocket(credencial.codigoSala, credencial.token, {
      onEstado: g.receberEstado,
      onEvento: (e, origem) => g.receberEvento(e, origem === 'privado'),
      onErro: g.receberErro,
      onStatus: g.setStatus,
    })

    g.anexarSocket(socket)
    socket.conectar()

    return () => {
      void socket.desconectar()
      useGame.getState().anexarSocket(null)
    }
  }, [credencial?.codigoSala, credencial?.token]) // eslint-disable-line react-hooks/exhaustive-deps
}
