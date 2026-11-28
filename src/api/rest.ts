import type { CredencialResponse, ErroDTO } from './types'

/** Erro vindo do backend, já no formato ErroDTO. */
export class ApiError extends Error {
  readonly codigo: string
  readonly status: number

  constructor(status: number, erro: ErroDTO) {
    super(erro.mensagem)
    this.codigo = erro.codigo
    this.status = status
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const resposta = await fetch(path, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })

  if (!resposta.ok) {
    const corpo = (await resposta.json().catch(() => null)) as ErroDTO | null
    throw new ApiError(resposta.status, corpo ?? { codigo: 'ERRO_HTTP', mensagem: `Erro ${resposta.status}` })
  }

  const texto = await resposta.text()
  return (texto ? JSON.parse(texto) : undefined) as T
}

export const salasApi = {
  /** POST /api/salas: cria a sala; quem cria vira anfitrião. */
  criar: (nome: string) =>
    request<CredencialResponse>('/api/salas', { method: 'POST', body: JSON.stringify({ nome }) }),

  /** POST /api/salas/{codigo}/jogadores: entra no lobby. */
  entrar: (codigoSala: string, nome: string) =>
    request<CredencialResponse>(`/api/salas/${encodeURIComponent(codigoSala)}/jogadores`, {
      method: 'POST',
      body: JSON.stringify({ nome }),
    }),

  /** GET /api/salas/{codigo}: 200 se existe, 404 se não. */
  existe: async (codigoSala: string) => {
    const r = await fetch(`/api/salas/${encodeURIComponent(codigoSala)}`)
    return r.ok
  },
}
