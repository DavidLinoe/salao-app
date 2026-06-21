import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Agendamento } from '../../models/agendamento.models';
import { AgendamentoItemComponent } from '../agendamento-item/agendamento-item.component';

// Componente apresentacional (dumb): lista de agendamentos.
@Component({
  selector: 'app-agendamento-list',
  imports: [AgendamentoItemComponent],
  templateUrl: './agendamento-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendamentoListComponent {
  readonly agendamentos = input<Agendamento[]>([]);
}
