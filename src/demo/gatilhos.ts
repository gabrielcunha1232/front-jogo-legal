import type { EventoMensagem } from '../api/types'
import { IDS, PRESIDENTE } from './fixtures'

/** Eventos que a demo pode disparar "ao vivo" para ver cada animação. */
export const GATILHOS: Record<string, { evento: EventoMensagem; privado: boolean }> = {
  'Papel secreto (envelope)': {
    privado: true,
    evento: { tipo: 'PapelDistribuido', dados: { destinatarioId: IDS[1], faccao: 'FASCISTA', ehHitler: false, aliadosVisiveis: [IDS[4], IDS[5]] } },
  },
  'Resultado de investigação': {
    privado: true,
    evento: { tipo: 'LealdadeInvestigada', dados: { destinatarioId: PRESIDENTE, alvoId: IDS[3], faccao: 'LIBERAL' } },
  },
  'Cartas espiadas': {
    privado: true,
    evento: { tipo: 'CartasEspiadas', dados: { destinatarioId: PRESIDENTE, cartas: ['FASCISTA', 'LIBERAL', 'FASCISTA'] } },
  },
  'Manchete: governo eleito': {
    privado: false,
    evento: { tipo: 'GovernoEleito', dados: { presidenteId: IDS[0], chancelerId: IDS[2] } },
  },
  'Manchete: política fascista': {
    privado: false,
    evento: { tipo: 'PoliticaPromulgada', dados: { politica: 'FASCISTA', porCaos: false, liberaisNoTabuleiro: 2, fascistasNoTabuleiro: 4 } },
  },
  'Manchete: caos': {
    privado: false,
    evento: { tipo: 'PoliticaPromulgada', dados: { politica: 'LIBERAL', porCaos: true, liberaisNoTabuleiro: 3, fascistasNoTabuleiro: 3 } },
  },
  'Manchete: execução': {
    privado: false,
    evento: { tipo: 'JogadorExecutado', dados: { presidenteId: IDS[0], alvoId: IDS[6] } },
  },
}
