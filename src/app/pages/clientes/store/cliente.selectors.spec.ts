import { ClienteSelectors } from './cliente.selectors';
import { initialState } from './cliente.reducer';

describe('ClienteSelectors', () => {
  it('seleciona lista vazia no estado inicial', () => {
    expect(ClienteSelectors.all.projector(initialState)).toEqual([]);
  });
});
