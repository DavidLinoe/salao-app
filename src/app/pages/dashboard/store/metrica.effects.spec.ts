import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Actions } from '@ngrx/effects';
import { MetricaEffects } from './metrica.effects';
import { MetricaApi } from '../apis/metrica.api';

describe('MetricaEffects', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        MetricaEffects,
        { provide: Actions, useValue: of() },
        { provide: MetricaApi, useValue: { list: () => of([]) } },
      ],
    });
  });

  it('é criado', () => {
    expect(TestBed.inject(MetricaEffects)).toBeTruthy();
  });
});
