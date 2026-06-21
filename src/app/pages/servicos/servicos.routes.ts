import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { servicosFeatureKey, servicoReducer } from './store/servico.reducer';
import { ServicoEffects } from './store/servico.effects';
import { ServicoComponent } from './containers/servico.component';

export const servicosRoutes: Routes = [
  {
    path: '',
    providers: [
      provideState(servicosFeatureKey, servicoReducer),
      provideEffects(ServicoEffects),
    ],
    component: ServicoComponent,
  },
];
