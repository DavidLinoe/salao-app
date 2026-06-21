import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Cliente } from '../../models/cliente.models';

// Componente apresentacional (dumb): item de Cliente.
@Component({
  selector: 'app-cliente-item',
  templateUrl: './cliente-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClienteItemComponent {
  readonly cliente = input.required<Cliente>();
}
