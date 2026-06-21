import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Agendamento } from '../models/agendamento.models';

export const AgendamentoActions = createActionGroup({
  source: 'Agendamento',
  events: {
    Load: emptyProps(),
    'Load Success': props<{ agendamentos: Agendamento[] }>(),
    'Load Failure': props<{ error: string }>(),
  },
});
