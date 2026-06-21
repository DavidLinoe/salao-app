import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { AgendamentoFacade } from '../facades/agendamento.facade';
import { AgendamentoListComponent } from '../components/agendamento-list/agendamento-list.component';

// Container (smart component) da feature agendamentos.
@Component({
  selector: 'app-agendamento',
  imports: [AgendamentoListComponent],
  templateUrl: './agendamento.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendamentoComponent implements OnInit {
  protected readonly facade = inject(AgendamentoFacade);

  ngOnInit(): void {
    this.facade.load();
  }
}
