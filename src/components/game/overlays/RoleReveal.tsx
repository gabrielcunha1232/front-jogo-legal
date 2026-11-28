import { useState } from 'react'
import { nomeDe } from '../../../game/selectors'
import { useGame } from '../../../store/game'
import { Button } from '../../ui/Button'
import { CardBack } from '../cards/CardBack'
import { FlipCard } from '../cards/FlipCard'
import { RoleFace } from '../cards/RoleFace'
import { Stage } from '../stage/Stage'

/** Início da partida: envelope com o papel secreto. Abre ao toque, fecha com "guardar". */
export function RoleReveal() {
  const papel = useGame((s) => s.papelRecebido)
  const estado = useGame((s) => s.estado)
  const dispensar = useGame((s) => s.dispensarPapel)
  const [aberto, setAberto] = useState(false)

  if (!papel) return null

  const fechar = () => { setAberto(false); dispensar() }

  return (
    <Stage
      camada="revelacao"
      selo="papel secreto"
      titulo={aberto ? 'Este é você' : 'Seu envelope chegou'}
      subtitulo={aberto
        ? papel.aliadosVisiveis.length > 0
          ? <>Seus aliados fascistas: <b>{papel.aliadosVisiveis.map((id) => nomeDe(estado, id)).join(', ')}</b></>
          : papel.faccao === 'LIBERAL' ? 'Descubra quem são os fascistas antes que seja tarde.' : 'Você não sabe quem são seus aliados.'
        : 'Confira se ninguém está olhando sua tela.'}
      rodape={aberto
        ? <Button grande variante="mostarda" onClick={fechar}>Guardar segredo</Button>
        : <Button grande variante="mostarda" onClick={() => setAberto(true)}>Abrir envelope</Button>}
    >
      <div className="animate-deal">
        <FlipCard revelada={aberto}
          verso={<CardBack tamanho="g" rotulo="ENVELOPE" />}
          frente={<RoleFace faccao={papel.faccao} hitler={papel.ehHitler} />} />
      </div>
    </Stage>
  )
}
