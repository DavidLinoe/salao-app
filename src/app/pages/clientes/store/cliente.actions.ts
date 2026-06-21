import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Cliente } from '../models/cliente.models';

export const ClienteActions = createActionGroup({
  source: 'Cliente',
  events: {
    Load: emptyProps(),
    'Load Success': props<{ clientes: Cliente[] }>(),
    'Load Failure': props<{ error: string }>(),
  },
});
