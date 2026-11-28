import { useState } from 'react'
import type { EstadoJogadorDTO } from '../../api/types'
import { nomeDe } from '../../game/selectors'

/** Papel secreto. Fica virado por padrão: ninguém do lado vê sua tela sem querer. */
export function RoleCard({ estado }: { estado: EstadoJogadorDTO }) {
  const [revelado, setRevelado] = useState(false)
  if (!estado.minhaFaccao) return null

  const liberal = estado.minhaFaccao === 'LIBERAL'
  const papel = estado.souHitler ? 'HITLER' : liberal ? 'LIBERAL' : 'FASCISTA'
  const cor = !revelado ? 'bg-ink text-paper' : liberal ? 'bg-liberal text-paper' : 'bg-fascista text-paper'

  return (
    <button
      type="button"
      onClick={() => setRevelado((r) => !r)}
      className={`retro-box retro-press w-full cursor-pointer p-4 text-left ${cor}`}
    >
      <p className="text-[10px] font-bold uppercase tracking-widest">
        Papel secreto · {revelado ? 'toque para esconder' : 'toque para revelar'}
      </p>
      {revelado ? (
        <>
          <p className="mt-1 font-display text-3xl">{papel}</p>
          {estado.aliadosVisiveis.length > 0 && (
            <p className="mt-2 text-xs">
              Fascistas que você conhece: {estado.aliadosVisiveis.map((id) => nomeDe(estado, id)).join(', ')}
            </p>
          )}
        </>
      ) : (
        <p className="mt-1 font-display text-3xl tracking-[0.3em]">???</p>
      )}
    </button>
  )
}
