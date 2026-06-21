import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { AgendamentoFacade } from './agendamento.facade';
import { initialState, agendamentosFeatureKey } from '../store/agendamento.reducer';

describe('AgendamentoFacade', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore({ initialState: { [agendamentosFeatureKey]: initialState } })],
    });
  });

  it('é criada', () => {
    expect(TestBed.inject(AgendamentoFacade)).toBeTruthy();
  });
});
