import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Metrica } from '../../models/metrica.models';
import { DashboardChartComponent } from '../dashboard-chart/dashboard-chart.component';

// Componente apresentacional (dumb): lista de dashboard.
@Component({
  selector: 'app-dashboard-summary',
  imports: [DashboardChartComponent],
  templateUrl: './dashboard-summary.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardSummaryComponent {
  readonly dashboard = input<Metrica[]>([]);
}
