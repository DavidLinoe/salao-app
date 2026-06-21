import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ClienteApi } from './cliente.api';
import { ApiService } from '../../../shared/services/api/api.service';

describe('ClienteApi', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: ApiService, useValue: { get: () => of([]) } }],
    });
  });

  it('é criado', () => {
    expect(TestBed.inject(ClienteApi)).toBeTruthy();
  });
});
