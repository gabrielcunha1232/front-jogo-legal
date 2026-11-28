import { useNavigate } from 'react-router'
import { Table } from '../components/game/Table'
import { DemoControls } from '../demo/DemoControls'
import { CODIGO_DEMO } from '../demo/fixtures'
import { useDemoGame } from '../demo/useDemoGame'
import { useGame } from '../store/game'

/** /demo: mesa falsa para desenvolver o visual sem o backend. */
export function DemoPage() {
  const navigate = useNavigate()
  const controles = useDemoGame()
  const estado = useGame((s) => s.estado)

  return (
    <Table codigo={CODIGO_DEMO} estado={estado} status="conectado" aoSair={() => navigate('/')}
      extraTopo={<DemoControls {...controles} />} />
  )
}
