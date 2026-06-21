import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Servico } from '../../models/servico.models';
import { ServicoItemComponent } from '../servico-item/servico-item.component';

// Componente apresentacional (dumb): lista de servicos.
@Component({
  selector: 'app-servico-list',
  imports: [ServicoItemComponent],
  templateUrl: './servico-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicoListComponent {
  readonly servicos = input<Servico[]>([]);
}
