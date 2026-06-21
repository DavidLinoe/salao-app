import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AgendamentoState, agendamentosFeatureKey, adapter } from './agendamento.reducer';

const selectState = createFeatureSelector<AgendamentoState>(agendamentosFeatureKey);
const { selectAll } = adapter.getSelectors();

export const AgendamentoSelectors = {
  all: createSelector(selectState, selectAll),
  loading: createSelector(selectState, (state) => state.loading),
  error: createSelector(selectState, (state) => state.error),
};
