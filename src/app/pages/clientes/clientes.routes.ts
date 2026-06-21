import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { clientesFeatureKey, clienteReducer } from './store/cliente.reducer';
import { ClienteEffects } from './store/cliente.effects';
import { ClienteComponent } from './containers/cliente.component';

export const clientesRoutes: Routes = [
  {
    path: '',
    providers: [
      provideState(clientesFeatureKey, clienteReducer),
      provideEffects(ClienteEffects),
    ],
    component: ClienteComponent,
  },
];
