import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Actions } from '@ngrx/effects';
import { AgendamentoEffects } from './agendamento.effects';
import { AgendamentoApi } from '../apis/agendamento.api';

describe('AgendamentoEffects', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AgendamentoEffects,
        { provide: Actions, useValue: of() },
        { provide: AgendamentoApi, useValue: { list: () => of([]) } },
      ],
    });
  });

  it('é criado', () => {
    expect(TestBed.inject(AgendamentoEffects)).toBeTruthy();
  });
});
