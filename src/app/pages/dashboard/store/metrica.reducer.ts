import { createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter } from '@ngrx/entity';
import { Metrica } from '../models/metrica.models';
import { MetricaActions } from './metrica.actions';

export const dashboardFeatureKey = 'dashboard';

export interface MetricaState extends EntityState<Metrica> {
  loading: boolean;
  error: string | null;
}

export const adapter = createEntityAdapter<Metrica>();

export const initialState: MetricaState = adapter.getInitialState({
  loading: false,
  error: null,
});

export const metricaReducer = createReducer(
  initialState,
  on(MetricaActions.load, (state) => ({ ...state, loading: true, error: null })),
  on(MetricaActions.loadSuccess, (state, { dashboard }) =>
    adapter.setAll(dashboard, { ...state, loading: false }),
  ),
  on(MetricaActions.loadFailure, (state, { error }) => ({ ...state, loading: false, error })),
);
