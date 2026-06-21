import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { MetricaActions } from '../store/metrica.actions';
import { MetricaSelectors } from '../store/metrica.selectors';

// Fachada: única porta de entrada da feature para os componentes.
@Injectable({ providedIn: 'root' })
export class MetricaFacade {
  private readonly store = inject(Store);

  readonly dashboard = this.store.selectSignal(MetricaSelectors.all);
  readonly loading = this.store.selectSignal(MetricaSelectors.loading);
  readonly error = this.store.selectSignal(MetricaSelectors.error);

  load(): void {
    this.store.dispatch(MetricaActions.load());
  }
}
