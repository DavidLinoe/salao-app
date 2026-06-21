import { servicoAdapter } from './servico.adapter';

describe('servicoAdapter', () => {
  it('mapeia dto -> domínio', () => {
    expect(servicoAdapter.toDomain({ id: '1' })).toEqual({ id: '1' });
  });
});
