import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ServicoState, servicosFeatureKey, adapter } from './servico.reducer';

const selectState = createFeatureSelector<ServicoState>(servicosFeatureKey);
const { selectAll } = adapter.getSelectors();

export const ServicoSelectors = {
  all: createSelector(selectState, selectAll),
  loading: createSelector(selectState, (state) => state.loading),
  error: createSelector(selectState, (state) => state.error),
};
