import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ClienteState, clientesFeatureKey, adapter } from './cliente.reducer';

const selectState = createFeatureSelector<ClienteState>(clientesFeatureKey);
const { selectAll } = adapter.getSelectors();

export const ClienteSelectors = {
  all: createSelector(selectState, selectAll),
  loading: createSelector(selectState, (state) => state.loading),
  error: createSelector(selectState, (state) => state.error),
};
