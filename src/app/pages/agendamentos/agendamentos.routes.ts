import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { agendamentosFeatureKey, agendamentoReducer } from './store/agendamento.reducer';
import { AgendamentoEffects } from './store/agendamento.effects';
import { AgendamentoComponent } from './containers/agendamento.component';

export const agendamentosRoutes: Routes = [
  {
    path: '',
    providers: [
      provideState(agendamentosFeatureKey, agendamentoReducer),
      provideEffects(AgendamentoEffects),
    ],
    component: AgendamentoComponent,
  },
];
