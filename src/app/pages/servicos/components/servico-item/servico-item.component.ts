import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Servico } from '../../models/servico.models';

// Componente apresentacional (dumb): item de Servico.
@Component({
  selector: 'app-servico-item',
  templateUrl: './servico-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicoItemComponent {
  readonly servico = input.required<Servico>();
}
