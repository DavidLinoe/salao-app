import { agendamentoAdapter } from './agendamento.adapter';

describe('agendamentoAdapter', () => {
  it('mapeia dto -> domínio', () => {
    expect(agendamentoAdapter.toDomain({ id: '1' })).toEqual({ id: '1' });
  });
});
