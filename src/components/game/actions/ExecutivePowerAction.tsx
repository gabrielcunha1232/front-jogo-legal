import type { AcaoMensagem, EstadoJogadorDTO, PoderExecutivo, UUID } from '../../../api/types'
import { PODER } from '../../../game/labels'
import { alvosDePoder, nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { Panel } from '../../ui/Panel'
import { PlayerList } from '../PlayerList'
import { WaitingPanel } from './WaitingPanel'

type PoderComAlvo = Exclude<PoderExecutivo, 'NENHUM' | 'ESPIAR_BARALHO'>

const PODERES_COM_ALVO: Record<PoderComAlvo, { instrucao: string; acao: (alvoId: UUID) => AcaoMensagem }> = {
  INVESTIGAR_LEALDADE: {
    instrucao: 'Escolha alguém para descobrir o partido (só você verá).',
    acao: (alvoId) => ({ tipo: 'INVESTIGAR', alvoId }),
  },
  ELEICAO_ESPECIAL: {
    instrucao: 'Escolha quem será o próximo presidente.',
    acao: (alvoId) => ({ tipo: 'ELEICAO_ESPECIAL', alvoId }),
  },
  EXECUCAO: {
    instrucao: 'Escolha quem será executado. Se for Hitler, os liberais vencem.',
    acao: (alvoId) => ({ tipo: 'EXECUTAR', alvoId }),
  },
}

export function ExecutivePowerAction({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)
  const poder = estado.poderPendente

  if (!papeis(estado).souPresidente) {
    return <WaitingPanel>{nomeDe(estado, estado.presidenteId)} vai usar o poder: {PODER[poder]}</WaitingPanel>
  }

  if (poder === 'NENHUM') return null

  return (
    <Panel titulo={`Poder: ${PODER[poder]}`} cor="bg-fascista text-paper">
      {poder === 'ESPIAR_BARALHO' ? (
        <>
          <p className="mb-3 text-sm">Veja as 3 próximas políticas do baralho. Só você verá.</p>
          <Button onClick={() => agir({ tipo: 'ESPIAR' })}>Espiar baralho</Button>
        </>
      ) : (
        <>
          <p className="mb-3 text-sm">{PODERES_COM_ALVO[poder].instrucao}</p>
          <PlayerList
            estado={estado}
            selecionaveis={alvosDePoder(estado)}
            onSelecionar={(alvoId) => agir(PODERES_COM_ALVO[poder].acao(alvoId))}
          />
        </>
      )}
    </Panel>
  )
}
