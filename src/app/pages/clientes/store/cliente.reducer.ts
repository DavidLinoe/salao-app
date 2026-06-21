import { createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter } from '@ngrx/entity';
import { Cliente } from '../models/cliente.models';
import { ClienteActions } from './cliente.actions';

export const clientesFeatureKey = 'clientes';

export interface ClienteState extends EntityState<Cliente> {
  loading: boolean;
  error: string | null;
}

export const adapter = createEntityAdapter<Cliente>();

export const initialState: ClienteState = adapter.getInitialState({
  loading: false,
  error: null,
});

export const clienteReducer = createReducer(
  initialState,
  on(ClienteActions.load, (state) => ({ ...state, loading: true, error: null })),
  on(ClienteActions.loadSuccess, (state, { clientes }) =>
    adapter.setAll(clientes, { ...state, loading: false }),
  ),
  on(ClienteActions.loadFailure, (state, { error }) => ({ ...state, loading: false, error })),
);
