import { useState } from 'react'
import type { EstadoJogadorDTO } from '../../api/types'
import { nomeDe } from '../../game/selectors'
import { CardBack } from './cards/CardBack'
import { FlipCard } from './cards/FlipCard'
import { RoleFace } from './cards/RoleFace'

/** Papel secreto na lateral. Fica virado por padrão: ninguém do lado vê sua tela sem querer. */
export function RoleCard({ estado }: { estado: EstadoJogadorDTO }) {
  const [revelado, setRevelado] = useState(false)
  if (!estado.minhaFaccao) return null

  return (
    <button type="button" onClick={() => setRevelado((r) => !r)}
      className="retro-box retro-press flex w-full cursor-pointer items-center gap-4 bg-paper p-3 text-left">
      <FlipCard revelada={revelado}
        verso={<CardBack tamanho="p" />}
        frente={<RoleFace faccao={estado.minhaFaccao} hitler={estado.souHitler} tamanho="p" />} />
      <span className="min-w-0">
        <span className="block font-display text-sm">Papel secreto</span>
        <span className="block text-xs">{revelado ? 'toque para esconder' : 'toque para espiar'}</span>
        {revelado && estado.aliadosVisiveis.length > 0 && (
          <span className="mt-1 block text-xs">
            Aliados: <b>{estado.aliadosVisiveis.map((id) => nomeDe(estado, id)).join(', ')}</b>
          </span>
        )}
      </span>
    </button>
  )
}
