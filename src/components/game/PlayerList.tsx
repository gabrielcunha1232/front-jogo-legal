import type { EstadoJogadorDTO, JogadorDTO, UUID } from '../../api/types'
import { useGame } from '../../store/game'
import { Badge } from '../ui/Badge'

/**
 * Mesa de jogadores. Quando `selecionaveis` é passado, vira um seletor de alvo
 * (nomear chanceler, investigar, eleição especial, execução).
 */
export function PlayerList({
  estado, selecionaveis, selecionado, onSelecionar,
}: {
  estado: EstadoJogadorDTO
  selecionaveis?: JogadorDTO[]
  selecionado?: UUID | null
  onSelecionar?: (id: UUID) => void
}) {
  const investigacoes = useGame((s) => s.investigacoes)
  const ultimaVotacao = useGame((s) => s.ultimaVotacao)
  const idsSelecionaveis = new Set(selecionaveis?.map((j) => j.id))
  const votando = estado.fase === 'ELEICAO_VOTACAO'

  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {estado.jogadores.map((j) => {
        const clicavel = idsSelecionaveis.has(j.id) && !!onSelecionar
        const aliado = estado.aliadosVisiveis.includes(j.id)
        const investigado = investigacoes[j.id]
        const voto = ultimaVotacao?.votos[j.id]

        return (
          <li key={j.id}>
            <button
              type="button"
              disabled={!clicavel}
              aria-pressed={selecionado === j.id}
              onClick={() => onSelecionar?.(j.id)}
              className={[
                'flex w-full items-center gap-2 border-3 border-ink px-2 py-2 text-left',
                selecionado === j.id ? 'retro-press cursor-pointer bg-ink text-paper shadow-hard outline-3 outline-offset-2 outline-mustard'
                  : clicavel ? 'retro-press cursor-pointer bg-mustard shadow-hard'
                  : j.vivo ? 'bg-paper shadow-hard-sm' : 'bg-paper-dark opacity-60',
                !clicavel && selecionaveis ? 'opacity-50' : '',
              ].join(' ')}
            >
              <span className={`grid h-8 w-8 shrink-0 place-items-center border-2 border-ink font-display text-sm text-paper
                ${aliado ? 'bg-fascista' : 'bg-ink'}`}>
                {j.vivo ? j.nome.slice(0, 1).toUpperCase() : '×'}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate font-bold ${j.vivo ? '' : 'line-through'}`}>
                  {j.nome}{j.id === estado.meuId && ' (você)'}
                </span>
                <span className="flex flex-wrap gap-1">
                  {j.id === estado.anfitriaoId && estado.fase === 'AGUARDANDO_JOGADORES' && <Badge>anfitrião</Badge>}
                  {j.ehPresidente && <Badge cor="bg-ink text-paper">presidente</Badge>}
                  {j.ehChanceler && <Badge cor="bg-olive text-paper">chanceler</Badge>}
                  {aliado && <Badge cor="bg-fascista text-paper">aliado</Badge>}
                  {investigado && (
                    <Badge cor={investigado === 'LIBERAL' ? 'bg-liberal text-paper' : 'bg-fascista text-paper'}>
                      lealdade: {investigado === 'LIBERAL' ? 'lib' : 'fasc'}
                    </Badge>
                  )}
                  {!j.vivo && <Badge cor="bg-ink-soft text-paper">executado</Badge>}
                  {votando && j.vivo && (j.jaVotou
                    ? <Badge cor="bg-paper-dark">votou</Badge>
                    : <Badge cor="bg-paper animate-blink">…</Badge>)}
                  {!votando && voto && (
                    <Badge cor={voto === 'SIM' ? 'bg-liberal text-paper' : 'bg-fascista text-paper'}>{voto}</Badge>
                  )}
                </span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
