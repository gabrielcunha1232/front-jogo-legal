import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { CreateRoomPanel } from '../components/home/CreateRoomPanel'
import { HomeHero } from '../components/home/HomeHero'
import { JoinRoomPanel } from '../components/home/JoinRoomPanel'
import { PlayerNamePanel, nomeValido } from '../components/home/PlayerNamePanel'
import { useEntrarNaSala } from '../hooks/useEntrarNaSala'

export function HomePage() {
  const [params] = useSearchParams()
  const [nome, setNome] = useState('')
  const [codigo, setCodigo] = useState(params.get('sala') ?? '')
  const { criar, entrar, carregando, erro } = useEntrarNaSala()

  const bloqueado = !nomeValido(nome) || carregando

  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-8 px-4 py-10">
      <HomeHero />

      <div className="grid gap-6 md:grid-cols-2">
        <PlayerNamePanel nome={nome} aoMudar={setNome} />
        <CreateRoomPanel desabilitado={bloqueado} aoCriar={() => void criar(nome)} />
        <JoinRoomPanel codigo={codigo} aoMudarCodigo={setCodigo} desabilitado={bloqueado}
          aoEntrar={() => void entrar(codigo, nome)} />
      </div>

      {erro && <p role="alert" className="retro-box bg-fascista p-3 text-paper">{erro}</p>}
    </main>
  )
}
