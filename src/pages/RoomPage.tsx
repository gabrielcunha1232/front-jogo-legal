import { Navigate, useNavigate, useParams } from 'react-router'
import { Table } from '../components/game/Table'
import { useGameConnection } from '../hooks/useGameConnection'
import { useGame } from '../store/game'
import { useSession } from '../store/session'

export function RoomPage() {
  const { codigo = '' } = useParams()
  const navigate = useNavigate()
  const credencial = useSession((s) => s.porSala[codigo])
  const esquecer = useSession((s) => s.esquecer)

  useGameConnection(credencial)

  const estado = useGame((s) => s.estado)
  const status = useGame((s) => s.status)

  // Sem token para esta sala: manda para a home já com o código preenchido.
  if (!credencial) return <Navigate to={`/?sala=${codigo}`} replace />

  const sair = () => {
    esquecer(codigo)
    navigate('/')
  }

  return <Table codigo={codigo} estado={estado} status={status} aoSair={sair} />
}
