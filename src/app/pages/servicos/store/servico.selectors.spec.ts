import { ServicoSelectors } from './servico.selectors';
import { initialState } from './servico.reducer';

describe('ServicoSelectors', () => {
  it('seleciona lista vazia no estado inicial', () => {
    expect(ServicoSelectors.all.projector(initialState)).toEqual([]);
  });
});
