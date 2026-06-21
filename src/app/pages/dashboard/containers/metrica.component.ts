import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { MetricaFacade } from '../facades/metrica.facade';
import { DashboardSummaryComponent } from '../components/dashboard-summary/dashboard-summary.component';

// Container (smart component) da feature dashboard.
@Component({
  selector: 'app-metrica',
  imports: [DashboardSummaryComponent],
  templateUrl: './metrica.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetricaComponent implements OnInit {
  protected readonly facade = inject(MetricaFacade);

  ngOnInit(): void {
    this.facade.load();
  }
}
