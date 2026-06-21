import { createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter } from '@ngrx/entity';
import { Agendamento } from '../models/agendamento.models';
import { AgendamentoActions } from './agendamento.actions';

export const agendamentosFeatureKey = 'agendamentos';

export interface AgendamentoState extends EntityState<Agendamento> {
  loading: boolean;
  error: string | null;
}

export const adapter = createEntityAdapter<Agendamento>();

export const initialState: AgendamentoState = adapter.getInitialState({
  loading: false,
  error: null,
});

export const agendamentoReducer = createReducer(
  initialState,
  on(AgendamentoActions.load, (state) => ({ ...state, loading: true, error: null })),
  on(AgendamentoActions.loadSuccess, (state, { agendamentos }) =>
    adapter.setAll(agendamentos, { ...state, loading: false }),
  ),
  on(AgendamentoActions.loadFailure, (state, { error }) => ({ ...state, loading: false, error })),
);
