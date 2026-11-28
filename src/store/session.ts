import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CredencialResponse } from '../api/types'

/**
 * Credenciais por sala, salvas no localStorage.
 * O token é o que permite voltar à partida após F5 ou queda de conexão:
 * o backend amarra o Principal ao id do jogador, não à sessão WebSocket.
 */
interface SessionState {
  porSala: Record<string, CredencialResponse>
  salvar: (credencial: CredencialResponse) => void
  esquecer: (codigoSala: string) => void
}

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      porSala: {},
      salvar: (c) => set((s) => ({ porSala: { ...s.porSala, [c.codigoSala]: c } })),
      esquecer: (codigo) =>
        set((s) => {
          const { [codigo]: _removida, ...resto } = s.porSala
          return { porSala: resto }
        }),
    }),
    { name: 'blefe:sessao' },
  ),
)
