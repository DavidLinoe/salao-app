import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Cliente } from '../../models/cliente.models';
import { ClienteItemComponent } from '../cliente-item/cliente-item.component';

// Componente apresentacional (dumb): lista de clientes.
@Component({
  selector: 'app-cliente-list',
  imports: [ClienteItemComponent],
  templateUrl: './cliente-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClienteListComponent {
  readonly clientes = input<Cliente[]>([]);
}
