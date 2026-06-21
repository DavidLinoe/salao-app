import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MetricaApi } from './metrica.api';
import { ApiService } from '../../../shared/services/api/api.service';

describe('MetricaApi', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: ApiService, useValue: { get: () => of([]) } }],
    });
  });

  it('é criado', () => {
    expect(TestBed.inject(MetricaApi)).toBeTruthy();
  });
});
