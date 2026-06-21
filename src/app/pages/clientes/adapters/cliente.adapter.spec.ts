import { clienteAdapter } from './cliente.adapter';

describe('clienteAdapter', () => {
  it('mapeia dto -> domínio', () => {
    expect(clienteAdapter.toDomain({ id: '1' })).toEqual({ id: '1' });
  });
});
