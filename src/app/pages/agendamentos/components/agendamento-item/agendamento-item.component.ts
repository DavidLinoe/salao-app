import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Agendamento } from '../../models/agendamento.models';

// Componente apresentacional (dumb): item de Agendamento.
@Component({
  selector: 'app-agendamento-item',
  templateUrl: './agendamento-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendamentoItemComponent {
  readonly agendamento = input.required<Agendamento>();
}
