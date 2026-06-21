import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AgendamentoActions } from '../store/agendamento.actions';
import { AgendamentoSelectors } from '../store/agendamento.selectors';

// Fachada: única porta de entrada da feature para os componentes.
@Injectable({ providedIn: 'root' })
export class AgendamentoFacade {
  private readonly store = inject(Store);

  readonly agendamentos = this.store.selectSignal(AgendamentoSelectors.all);
  readonly loading = this.store.selectSignal(AgendamentoSelectors.loading);
  readonly error = this.store.selectSignal(AgendamentoSelectors.error);

  load(): void {
    this.store.dispatch(AgendamentoActions.load());
  }
}
