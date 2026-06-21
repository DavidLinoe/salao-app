import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { AgendamentoComponent } from './agendamento.component';
import { initialState, agendamentosFeatureKey } from '../store/agendamento.reducer';

describe('AgendamentoComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendamentoComponent],
      providers: [provideMockStore({ initialState: { [agendamentosFeatureKey]: initialState } })],
    }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(AgendamentoComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
