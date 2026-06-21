import { AgendamentoSelectors } from './agendamento.selectors';
import { initialState } from './agendamento.reducer';

describe('AgendamentoSelectors', () => {
  it('seleciona lista vazia no estado inicial', () => {
    expect(AgendamentoSelectors.all.projector(initialState)).toEqual([]);
  });
});
