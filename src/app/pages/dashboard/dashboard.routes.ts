import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { dashboardFeatureKey, metricaReducer } from './store/metrica.reducer';
import { MetricaEffects } from './store/metrica.effects';
import { MetricaComponent } from './containers/metrica.component';

export const dashboardRoutes: Routes = [
  {
    path: '',
    providers: [
      provideState(dashboardFeatureKey, metricaReducer),
      provideEffects(MetricaEffects),
    ],
    component: MetricaComponent,
  },
];
