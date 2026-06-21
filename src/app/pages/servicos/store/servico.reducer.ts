import { createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter } from '@ngrx/entity';
import { Servico } from '../models/servico.models';
import { ServicoActions } from './servico.actions';

export const servicosFeatureKey = 'servicos';

export interface ServicoState extends EntityState<Servico> {
  loading: boolean;
  error: string | null;
}

export const adapter = createEntityAdapter<Servico>();

export const initialState: ServicoState = adapter.getInitialState({
  loading: false,
  error: null,
});

export const servicoReducer = createReducer(
  initialState,
  on(ServicoActions.load, (state) => ({ ...state, loading: true, error: null })),
  on(ServicoActions.loadSuccess, (state, { servicos }) =>
    adapter.setAll(servicos, { ...state, loading: false }),
  ),
  on(ServicoActions.loadFailure, (state, { error }) => ({ ...state, loading: false, error })),
);
