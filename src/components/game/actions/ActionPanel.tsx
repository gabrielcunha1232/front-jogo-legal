import type { ComponentType } from 'react'
import type { EstadoJogadorDTO, FaseDoJogo } from '../../../api/types'
import { papeis } from '../../../game/selectors'
import { ChancellorEnactAction } from './ChancellorEnactAction'
import { ExecutivePowerAction } from './ExecutivePowerAction'
import { LobbyAction } from './LobbyAction'
import { NominationAction } from './NominationAction'
import { PresidentDiscardAction } from './PresidentDiscardAction'
import { VetoDecisionAction } from './VetoDecisionAction'
import { VotingAction } from './VotingAction'
import { WaitingPanel } from './WaitingPanel'

type ActionProps = { estado: EstadoJogadorDTO }

const Mensagem = (texto: string): ComponentType<ActionProps> => () => <WaitingPanel>{texto}</WaitingPanel>

/**
 * "O que eu faço agora?" Uma tela por fase da máquina de estados do backend (FaseDoJogo).
 * O Record obriga a cobrir toda fase nova. O cliente só ESCONDE botões; quem valida é o servidor.
 */
const POR_FASE: Record<FaseDoJogo, ComponentType<ActionProps>> = {
  AGUARDANDO_JOGADORES: LobbyAction,
  DISTRIBUICAO_PAPEIS: Mensagem('Distribuindo papéis secretos'),
  ELEICAO_NOMEACAO: NominationAction,
  ELEICAO_VOTACAO: VotingAction,
  SESSAO_LEGISLATIVA_PRESIDENTE: PresidentDiscardAction,
  SESSAO_LEGISLATIVA_CHANCELER: ChancellorEnactAction,
  DECISAO_VETO_PRESIDENTE: VetoDecisionAction,
  ACAO_EXECUTIVA: ExecutivePowerAction,
  FIM_DE_JOGO: Mensagem('Partida encerrada'),
}

const FASES_DE_ESPECTADOR: FaseDoJogo[] = ['AGUARDANDO_JOGADORES', 'FIM_DE_JOGO']

export function ActionPanel({ estado }: ActionProps) {
  if (!papeis(estado).estouVivo && !FASES_DE_ESPECTADOR.includes(estado.fase)) {
    return <WaitingPanel>Você foi executado. Pode assistir, mas não pode falar sobre seu papel</WaitingPanel>
  }

  const Acao = POR_FASE[estado.fase]
  return <Acao estado={estado} />
}
