import { metricaReducer, initialState } from './metrica.reducer';

describe('metricaReducer', () => {
  it('retorna o estado inicial', () => {
    expect(metricaReducer(undefined, { type: '@@init' } as never)).toEqual(initialState);
  });
});
