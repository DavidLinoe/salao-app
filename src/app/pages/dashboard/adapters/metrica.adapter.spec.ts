import { metricaAdapter } from './metrica.adapter';

describe('metricaAdapter', () => {
  it('mapeia dto -> domínio', () => {
    expect(metricaAdapter.toDomain({ id: '1' })).toEqual({ id: '1' });
  });
});
