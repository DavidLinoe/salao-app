import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Servico } from '../models/servico.models';

export const ServicoActions = createActionGroup({
  source: 'Servico',
  events: {
    Load: emptyProps(),
    'Load Success': props<{ servicos: Servico[] }>(),
    'Load Failure': props<{ error: string }>(),
  },
});
