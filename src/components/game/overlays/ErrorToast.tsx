import { useEffect } from 'react'
import { useGame } from '../../../store/game'

/** Erros chegam só para quem errou (/user/queue/erros). Some sozinho. */
export function ErrorToast() {
  const erro = useGame((s) => s.erro)
  const limpar = useGame((s) => s.limparErro)

  useEffect(() => {
    if (!erro) return
    const t = setTimeout(limpar, 5000)
    return () => clearTimeout(t)
  }, [erro, limpar])

  if (!erro) return null

  return (
    <div role="alert"
      className="retro-box animate-pop fixed bottom-4 left-4 right-4 z-50 bg-fascista p-3 text-paper sm:left-auto sm:w-96">
      <p className="font-display text-xs">{erro.codigo.replaceAll('_', ' ')}</p>
      <p className="text-sm">{erro.mensagem}</p>
    </div>
  )
}
