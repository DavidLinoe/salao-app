import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { MetricaComponent } from './metrica.component';
import { initialState, dashboardFeatureKey } from '../store/metrica.reducer';

describe('MetricaComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MetricaComponent],
      providers: [provideMockStore({ initialState: { [dashboardFeatureKey]: initialState } })],
    }).compileComponents();
  });

  it('é criado', () => {
    const fixture = TestBed.createComponent(MetricaComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
