import { MetricaSelectors } from './metrica.selectors';
import { initialState } from './metrica.reducer';

describe('MetricaSelectors', () => {
  it('seleciona lista vazia no estado inicial', () => {
    expect(MetricaSelectors.all.projector(initialState)).toEqual([]);
  });
});
