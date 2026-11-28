import { useEtapas } from '../../../game/motion'
import { nomeDe } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { CardBack } from '../cards/CardBack'
import { FlipCard } from '../cards/FlipCard'
import { PartyCard } from '../cards/PartyCard'
import { Stage } from '../stage/Stage'

const ETAPAS = ['abrindo', 'revelado'] as const
const DURACOES = [900] as const

/** Resultado da investigação: o dossiê chega e vira sozinho, revelando o partido. */
export function InvestigationReveal() {
  const investigacao = useGame((s) => s.investigacaoRecebida)
  if (!investigacao) return null
  return <Conteudo key={investigacao.alvoId} {...investigacao} />
}

function Conteudo({ alvoId, faccao }: { alvoId: string; faccao: 'LIBERAL' | 'FASCISTA' }) {
  const estado = useGame((s) => s.estado)
  const dispensar = useGame((s) => s.dispensarInvestigacao)
  const etapa = useEtapas(ETAPAS, DURACOES)
  const nome = nomeDe(estado, alvoId)

  return (
    <Stage camada="revelacao" selo="dossiê confidencial" titulo={`Investigação: ${nome}`}
      subtitulo={etapa === 'revelado' ? 'Você pode contar a verdade à mesa… ou mentir.' : 'Abrindo o dossiê…'}
      rodape={etapa === 'revelado' && <Button grande variante="mostarda" onClick={dispensar}>Fechar dossiê</Button>}>
      <div className="animate-deal">
        <FlipCard revelada={etapa === 'revelado'}
          verso={<CardBack tamanho="g" rotulo="DOSSIÊ" />}
          frente={<PartyCard faccao={faccao} nome={nome} />} />
      </div>
    </Stage>
  )
}
