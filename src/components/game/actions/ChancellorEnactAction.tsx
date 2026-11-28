import { useState } from 'react'
import type { EstadoJogadorDTO } from '../../../api/types'
import { nomeDe, papeis } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { CardBack } from '../cards/CardBack'
import { PolicyCard } from '../PolicyCard'
import { CardChoice } from '../stage/CardChoice'
import { Stage } from '../stage/Stage'
import { WaitingPanel } from './WaitingPanel'

/** Chanceler: 2 cartas chegam viradas do presidente → "Revelar" → escolhe a que será promulgada. */
export function ChancellorEnactAction({ estado }: { estado: EstadoJogadorDTO }) {
  if (!papeis(estado).souChanceler) {
    return (
      <WaitingPanel visual={<div className="flex gap-1"><CardBack tamanho="p" /><CardBack tamanho="p" /></div>}>
        {nomeDe(estado, estado.chancelerId)} recebeu 2 políticas e está escolhendo
      </WaitingPanel>
    )
  }
  return <ChancellorStage estado={estado} />
}

function ChancellorStage({ estado }: { estado: EstadoJogadorDTO }) {
  const agir = useGame((s) => s.agir)
  const [revelada, setRevelada] = useState(false)
  const presidente = nomeDe(estado, estado.presidenteId)

  return (
    <Stage
      titulo="Sessão legislativa"
      subtitulo={revelada
        ? <>Escolha a política que será <b>promulgada</b>. A outra vai para o descarte.</>
        : <><b>{presidente}</b> te enviou 2 políticas, viradas para baixo.</>}
      rodape={!revelada && (
        <Button grande variante="mostarda" onClick={() => setRevelada(true)}>Revelar cartas</Button>
      )}
    >
      <CardChoice
        faces={estado.minhasCartas.map((c, i) => <PolicyCard key={i} faccao={c} tamanho="g" />)}
        revelada={revelada}
        entrada="slide"
        verbo={() => 'Promulgar esta'}
        saidaEscolhida="enact"
        saidaOutras="discard"
        aoConfirmar={(indice) => agir({ tipo: 'PROMULGAR', indice })}
        extra={estado.vetoDisponivel && (
          <Button grande variante="papel" onClick={() => agir({ tipo: 'PROPOR_VETO' })}>Propor veto</Button>
        )}
      />
    </Stage>
  )
}
