import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { ServicoActions } from '../store/servico.actions';
import { ServicoSelectors } from '../store/servico.selectors';

// Fachada: única porta de entrada da feature para os componentes.
@Injectable({ providedIn: 'root' })
export class ServicoFacade {
  private readonly store = inject(Store);

  readonly servicos = this.store.selectSignal(ServicoSelectors.all);
  readonly loading = this.store.selectSignal(ServicoSelectors.loading);
  readonly error = this.store.selectSignal(ServicoSelectors.error);

  load(): void {
    this.store.dispatch(ServicoActions.load());
  }
}
