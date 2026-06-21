import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { MetricaFacade } from './metrica.facade';
import { initialState, dashboardFeatureKey } from '../store/metrica.reducer';

describe('MetricaFacade', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore({ initialState: { [dashboardFeatureKey]: initialState } })],
    });
  });

  it('é criada', () => {
    expect(TestBed.inject(MetricaFacade)).toBeTruthy();
  });
});
