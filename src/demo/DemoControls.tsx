import type { FaseDoJogo, PoderExecutivo } from '../api/types'
import { FASE, PODER } from '../game/labels'
import { FASES_DEMO, IDS, NOMES, PODERES_DEMO } from './fixtures'
import { ACAO_PASSAR_PRESIDENCIA, ACAO_REVELAR_VOTOS, GATILHOS } from './gatilhos'

const estiloSelect = 'retro-box bg-paper px-2 py-1 text-xs font-bold uppercase shadow-hard-sm'

export function DemoControls({
  fase, setFase, meuId, setMeuId, poder, setPoder, disparar,
}: {
  fase: FaseDoJogo
  setFase: (f: FaseDoJogo) => void
  meuId: string
  setMeuId: (id: string) => void
  poder: PoderExecutivo
  setPoder: (p: PoderExecutivo) => void
  disparar: (gatilho: string) => void
}) {
  return (
    <>
      <select className={estiloSelect} value={fase} onChange={(e) => setFase(e.target.value as FaseDoJogo)}>
        {FASES_DEMO.map((f) => <option key={f} value={f}>{FASE[f]}</option>)}
      </select>
      <select className={estiloSelect} value={meuId} onChange={(e) => setMeuId(e.target.value)}>
        {NOMES.map((n, i) => <option key={n} value={IDS[i]}>ver como {n}</option>)}
      </select>
      {fase === 'ACAO_EXECUTIVA' && (
        <select className={estiloSelect} value={poder} onChange={(e) => setPoder(e.target.value as PoderExecutivo)}>
          {PODERES_DEMO.map((p) => <option key={p} value={p}>{PODER[p]}</option>)}
        </select>
      )}
      <select className={estiloSelect} value="" onChange={(e) => disparar(e.target.value)}>
        <option value="" disabled>disparar…</option>
        {[ACAO_PASSAR_PRESIDENCIA, ACAO_REVELAR_VOTOS, ...Object.keys(GATILHOS)].map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>
    </>
  )
}
