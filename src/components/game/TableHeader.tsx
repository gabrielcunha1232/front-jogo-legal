import type { ReactNode } from 'react'
import type { StatusConexao } from '../../api/socket'
import type { FaseDoJogo } from '../../api/types'
import { FASE } from '../../game/labels'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'

const corStatus: Record<StatusConexao, string> = {
  conectado: 'bg-olive text-paper',
  conectando: 'bg-mustard',
  reconectando: 'bg-mustard animate-blink',
  desconectado: 'bg-fascista text-paper',
}

export function TableHeader({
  codigo, fase, status, aoSair, extra,
}: {
  codigo: string
  fase?: FaseDoJogo
  status: StatusConexao
  aoSair: () => void
  extra?: ReactNode
}) {
  const copiarConvite = () => {
    void navigator.clipboard?.writeText(`${window.location.origin}/?sala=${codigo}`)
  }

  return (
    <header className="mb-6 flex flex-wrap items-center gap-3">
      <Logo className="text-3xl" />
      <button type="button" onClick={copiarConvite} title="Copiar link de convite"
        className="retro-box retro-press cursor-pointer bg-paper px-3 py-1 font-display tracking-[0.3em]">
        {codigo}
      </button>
      {fase && <Badge cor="bg-ink text-paper">{FASE[fase]}</Badge>}
      <Badge cor={corStatus[status]}>{status}</Badge>
      {extra}
      <Button variante="papel" className="ml-auto" onClick={aoSair}>Sair</Button>
    </header>
  )
}
