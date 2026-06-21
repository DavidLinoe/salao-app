import { agendamentoReducer, initialState } from './agendamento.reducer';

describe('agendamentoReducer', () => {
  it('retorna o estado inicial', () => {
    expect(agendamentoReducer(undefined, { type: '@@init' } as never)).toEqual(initialState);
  });
});
