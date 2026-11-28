import type { EstadoJogadorDTO, EventoMensagem } from '../api/types'
import { PODER } from './labels'
import { nomeDe } from './selectors'

export interface Manchete {
  titulo: string
  linha?: string
  cor: 'tinta' | 'liberal' | 'fascista' | 'mostarda'
}

/**
 * Quais eventos PÚBLICOS viram manchete carimbada na tela de todos.
 * Eventos miúdos (voto registrado, novo presidente) ficam só no diário.
 */
export function manchete(ev: EventoMensagem, estado: EstadoJogadorDTO | null): Manchete | null {
  const n = (id: string) => nomeDe(estado, id)
  switch (ev.tipo) {
    case 'PartidaIniciada':
      return { titulo: 'A partida começou', linha: `${ev.dados.totalJogadores} jogadores à mesa`, cor: 'tinta' }
    case 'GovernoEleito':
      return { titulo: 'Governo eleito', linha: `${n(ev.dados.presidenteId)} + ${n(ev.dados.chancelerId)}`, cor: 'liberal' }
    case 'VotosRevelados':
      return ev.dados.aprovada ? null : { titulo: 'Governo rejeitado', cor: 'mostarda' }
    case 'PoliticaPromulgada':
      return {
        titulo: ev.dados.politica === 'LIBERAL' ? 'Política liberal' : 'Política fascista',
        linha: ev.dados.porCaos ? 'promulgada pelo caos' : 'promulgada',
        cor: ev.dados.politica === 'LIBERAL' ? 'liberal' : 'fascista',
      }
    case 'VetoDecidido':
      return ev.dados.aceito ? { titulo: 'Agenda vetada', cor: 'mostarda' } : null
    case 'PoderExecutivoLiberado':
      return { titulo: PODER[ev.dados.poder], linha: `poder do presidente ${n(ev.dados.presidenteId)}`, cor: 'fascista' }
    case 'EleicaoEspecialConvocada':
      return { titulo: 'Eleição especial', linha: `${n(ev.dados.novoPresidenteId)} assume a presidência`, cor: 'fascista' }
    case 'JogadorExecutado':
      return { titulo: 'Executado', linha: n(ev.dados.alvoId), cor: 'tinta' }
    default:
      return null
  }
}
