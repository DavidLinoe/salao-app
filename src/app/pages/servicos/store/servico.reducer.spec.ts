import { servicoReducer, initialState } from './servico.reducer';

describe('servicoReducer', () => {
  it('retorna o estado inicial', () => {
    expect(servicoReducer(undefined, { type: '@@init' } as never)).toEqual(initialState);
  });
});
