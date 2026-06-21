import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Metrica } from '../../models/metrica.models';

// Componente apresentacional (dumb): item de Metrica.
@Component({
  selector: 'app-dashboard-chart',
  templateUrl: './dashboard-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardChartComponent {
  readonly metrica = input.required<Metrica>();
}
