import { useState, type ReactNode } from 'react'
import type { EstadoJogadorDTO, UUID } from '../../../api/types'
import { quemAge } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Modal } from '../../ui/Modal'
import { Panel } from '../../ui/Panel'
import { Board } from '../Board'
import { BoardMini } from '../BoardMini'
import { Ballot } from './Ballot'
import { NA_CADEIRA, posicaoNaMesa } from './geometria'
import { Placard } from './Placard'
import { Seat } from './Seat'

/** Onde ficam as coisas entre a cadeira e o centro (fração do raio). */
const RAIO_PLACA = 0.74
const RAIO_CEDULA = 0.56

const CENTRO = { left: '50%', top: '50%' }

/**
 * Mesa de reunião vista de cima. Você senta embaixo; os outros seguem a ordem
 * da rotação presidencial (a ordem de `estado.jogadores`, vinda do backend) no sentido horário.
 *
 * Celular: mesa redonda e, no centro, o placar mini (toque abre o tabuleiro completo).
 * Computador (sm+): mesa oval com o tabuleiro compacto no centro.
 */
export function MeetingTable({
  estado, centro, vagas = 0,
}: {
  estado: EstadoJogadorDTO
  /** Substitui o centro da mesa nos dois tamanhos (ex.: código da sala no lobby). */
  centro?: ReactNode
  /** Cadeiras vazias extras (lobby). */
  vagas?: number
}) {
  const investigacoes = useGame((s) => s.investigacoes)
  const ultimaVotacao = useGame((s) => s.ultimaVotacao)
  const [tabuleiroAberto, setTabuleiroAberto] = useState(false)

  const cadeiras = [...estado.jogadores, ...Array.from({ length: vagas }, () => null)]
  const total = cadeiras.length
  const meuIndice = estado.jogadores.findIndex((j) => j.id === estado.meuId)
  const indiceDe = (id: UUID | null) => estado.jogadores.findIndex((j) => j.id === id)
  const pos = (id: UUID | null, raio: number) => {
    const i = indiceDe(id)
    return i < 0 ? CENTRO : posicaoNaMesa(i, total, meuIndice, raio)
  }

  const agindo = quemAge(estado)
  const votando = estado.fase === 'ELEICAO_VOTACAO'
  const iniciou = estado.fase !== 'AGUARDANDO_JOGADORES'

  return (
    <>
      <div className="relative mx-auto aspect-square w-full max-w-md sm:aspect-[16/10] sm:max-w-none">
        {/* tampo da mesa */}
        <div className="absolute inset-[17%] rounded-[50%] border-4 border-ink bg-olive sm:inset-x-[12%] sm:inset-y-[15%]"
          style={{ boxShadow: 'var(--shadow-hard-lg)' }}>
          <div className="absolute inset-2 rounded-[50%] border-2 border-paper/25 sm:inset-3" />
        </div>

        {/* centro */}
        <div className="absolute inset-0 flex items-center justify-center">
          {centro ?? (
            <>
              <div className="sm:hidden"><BoardMini estado={estado} onClick={() => setTabuleiroAberto(true)} /></div>
              <div className="hidden w-[50%] max-w-md sm:block"><Board estado={estado} compacto /></div>
            </>
          )}
        </div>

        {/* cédulas: viradas enquanto se vota; viram juntas na revelação */}
        {estado.jogadores.map((j, i) => {
          const voto = ultimaVotacao?.votos[j.id]
          if (!(votando && j.jaVotou) && !voto) return null
          return (
            <div key={`cedula-${j.id}`} className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={posicaoNaMesa(i, total, meuIndice, RAIO_CEDULA)}>
              <Ballot voto={votando ? undefined : voto} atraso={i * 90} />
            </div>
          )
        })}

        {/* plaquinhas: sempre montadas, deslizam de cadeira em cadeira */}
        {iniciou && (
          <>
            <Placard texto="PRESIDENTE" curto="PRES" cor="bg-ink text-paper"
              visivel={!!estado.presidenteId} posicao={pos(estado.presidenteId, RAIO_PLACA)} />
            <Placard texto={votando ? 'CANDIDATO' : 'CHANCELER'} curto={votando ? 'CAND' : 'CHANC'}
              cor="bg-mustard text-ink" tracejada={votando}
              visivel={!!estado.chancelerId} posicao={pos(estado.chancelerId, RAIO_PLACA)} />
          </>
        )}

        {/* cadeiras */}
        {cadeiras.map((j, i) => (
          <div key={j?.id ?? `vaga-${i}`} className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={posicaoNaMesa(i, total, meuIndice, NA_CADEIRA)}>
            <Seat
              jogador={j}
              souEu={j?.id === estado.meuId}
              aliado={!!j && estado.aliadosVisiveis.includes(j.id)}
              investigado={j ? investigacoes[j.id] : undefined}
              agindo={!!j && agindo.has(j.id)}
              anfitriao={!iniciou && j?.id === estado.anfitriaoId}
            />
          </div>
        ))}
      </div>

      {tabuleiroAberto && (
        <Modal aoFechar={() => setTabuleiroAberto(false)}>
          <Panel titulo="Tabuleiro" acoes={
            <button type="button" onClick={() => setTabuleiroAberto(false)} aria-label="Fechar"
              className="cursor-pointer font-display text-sm">✕</button>
          }>
            <Board estado={estado} />
          </Panel>
        </Modal>
      )}
    </>
  )
}
