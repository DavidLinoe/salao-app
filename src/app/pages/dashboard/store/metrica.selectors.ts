import { createFeatureSelector, createSelector } from '@ngrx/store';
import { MetricaState, dashboardFeatureKey, adapter } from './metrica.reducer';

const selectState = createFeatureSelector<MetricaState>(dashboardFeatureKey);
const { selectAll } = adapter.getSelectors();

export const MetricaSelectors = {
  all: createSelector(selectState, selectAll),
  loading: createSelector(selectState, (state) => state.loading),
  error: createSelector(selectState, (state) => state.error),
};
