import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AgendamentoApi } from './agendamento.api';
import { ApiService } from '../../../shared/services/api/api.service';

describe('AgendamentoApi', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: ApiService, useValue: { get: () => of([]) } }],
    });
  });

  it('é criado', () => {
    expect(TestBed.inject(AgendamentoApi)).toBeTruthy();
  });
});
