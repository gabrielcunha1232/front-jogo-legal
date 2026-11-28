import { useState } from 'react'
import type { AcaoMensagem, EstadoJogadorDTO, PoderExecutivo, UUID } from '../../../api/types'
import { PODER } from '../../../game/labels'
import { alvosDePoder, nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { DeckShuffle } from '../cards/DeckShuffle'
import { PlayerList } from '../PlayerList'
import { Stage } from '../stage/Stage'
import { WaitingPanel } from './WaitingPanel'

type PoderComAlvo = Exclude<PoderExecutivo, 'NENHUM' | 'ESPIAR_BARALHO'>

const PODERES_COM_ALVO: Record<PoderComAlvo, {
  instrucao: string
  confirmar: (nome: string) => string
  acao: (alvoId: UUID) => AcaoMensagem
}> = {
  INVESTIGAR_LEALDADE: {
    instrucao: 'Escolha alguém para descobrir o partido. Só você verá o resultado.',
    confirmar: (n) => `Investigar ${n}`,
    acao: (alvoId) => ({ tipo: 'INVESTIGAR', alvoId }),
  },
  ELEICAO_ESPECIAL: {
    instrucao: 'Escolha quem será o próximo presidente.',
    confirmar: (n) => `Nomear ${n}`,
    acao: (alvoId) => ({ tipo: 'ELEICAO_ESPECIAL', alvoId }),
  },
  EXECUCAO: {
    instrucao: 'Escolha quem será executado. Se for Hitler, os liberais vencem na hora.',
    confirmar: (n) => `Executar ${n}`,
    acao: (alvoId) => ({ tipo: 'EXECUTAR', alvoId }),
  },
}

export function ExecutivePowerAction({ estado }: { estado: EstadoJogadorDTO }) {
  const poder = estado.poderPendente

  if (!papeis(estado).souPresidente) {
    return <WaitingPanel>{nomeDe(estado, estado.presidenteId)} vai usar o poder: {PODER[poder]}</WaitingPanel>
  }
  if (poder === 'NENHUM') return null
  if (poder === 'ESPIAR_BARALHO') return <SpyStage />
  return <TargetStage estado={estado} poder={poder} />
}

function SpyStage() {
  const agir = useGame((s) => s.agir)
  return (
    <Stage titulo="Espiar baralho" subtitulo="Veja as 3 próximas políticas do baralho sem mudar a ordem."
      rodape={<Button grande variante="mostarda" onClick={() => agir({ tipo: 'ESPIAR' })}>Espiar</Button>}>
      <DeckShuffle tamanho="g" />
    </Stage>
  )
}

/** Poderes com alvo pedem confirmação: escolher alguém não pode ser um clique acidental. */
function TargetStage({ estado, poder }: { estado: EstadoJogadorDTO; poder: PoderComAlvo }) {
  const agir = useGame((s) => s.agir)
  const [alvo, setAlvo] = useState<UUID | null>(null)
  const config = PODERES_COM_ALVO[poder]

  return (
    <Stage
      titulo={PODER[poder]}
      selo="poder executivo"
      subtitulo={config.instrucao}
      rodape={
        <Button grande variante={poder === 'EXECUCAO' ? 'fascista' : 'mostarda'} disabled={!alvo}
          onClick={() => alvo && agir(config.acao(alvo))}>
          {alvo ? config.confirmar(nomeDe(estado, alvo)) : 'Escolha um jogador'}
        </Button>
      }
    >
      <div className="retro-box w-full max-w-xl bg-paper p-3 text-left text-ink">
        <PlayerList estado={estado} selecionaveis={alvosDePoder(estado)} selecionado={alvo} onSelecionar={setAlvo} />
      </div>
    </Stage>
  )
}
