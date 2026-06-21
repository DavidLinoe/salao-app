import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ServicoApi } from './servico.api';
import { ApiService } from '../../../shared/services/api/api.service';

describe('ServicoApi', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: ApiService, useValue: { get: () => of([]) } }],
    });
  });

  it('é criado', () => {
    expect(TestBed.inject(ServicoApi)).toBeTruthy();
  });
});
