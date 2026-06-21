import { clienteReducer, initialState } from './cliente.reducer';

describe('clienteReducer', () => {
  it('retorna o estado inicial', () => {
    expect(clienteReducer(undefined, { type: '@@init' } as never)).toEqual(initialState);
  });
});
