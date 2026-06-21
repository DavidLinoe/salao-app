import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { ClienteActions } from '../store/cliente.actions';
import { ClienteSelectors } from '../store/cliente.selectors';

// Fachada: única porta de entrada da feature para os componentes.
@Injectable({ providedIn: 'root' })
export class ClienteFacade {
  private readonly store = inject(Store);

  readonly clientes = this.store.selectSignal(ClienteSelectors.all);
  readonly loading = this.store.selectSignal(ClienteSelectors.loading);
  readonly error = this.store.selectSignal(ClienteSelectors.error);

  load(): void {
    this.store.dispatch(ClienteActions.load());
  }
}
