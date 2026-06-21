import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Metrica } from '../models/metrica.models';

export const MetricaActions = createActionGroup({
  source: 'Metrica',
  events: {
    Load: emptyProps(),
    'Load Success': props<{ dashboard: Metrica[] }>(),
    'Load Failure': props<{ error: string }>(),
  },
});
