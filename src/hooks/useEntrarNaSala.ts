import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ApiError, salasApi } from '../api/rest'
import type { CredencialResponse } from '../api/types'
import { useSession } from '../store/session'

/** Criar/entrar na sala via REST, guardar o token e ir para a mesa. */
export function useEntrarNaSala() {
  const navigate = useNavigate()
  const salvar = useSession((s) => s.salvar)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  async function executar(chamada: () => Promise<CredencialResponse>) {
    setErro(null)
    setCarregando(true)
    try {
      const credencial = await chamada()
      salvar(credencial)
      navigate(`/sala/${credencial.codigoSala}`)
    } catch (e) {
      setErro(e instanceof ApiError ? e.message : 'Não foi possível falar com o servidor.')
    } finally {
      setCarregando(false)
    }
  }

  return {
    carregando,
    erro,
    criar: (nome: string) => executar(() => salasApi.criar(nome.trim())),
    entrar: (codigo: string, nome: string) =>
      executar(() => salasApi.entrar(codigo.trim().toUpperCase(), nome.trim())),
  }
}
