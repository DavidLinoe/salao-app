import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { ClienteFacade } from '../facades/cliente.facade';
import { ClienteListComponent } from '../components/cliente-list/cliente-list.component';

// Container (smart component) da feature clientes.
@Component({
  selector: 'app-cliente',
  imports: [ClienteListComponent],
  templateUrl: './cliente.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClienteComponent implements OnInit {
  protected readonly facade = inject(ClienteFacade);

  ngOnInit(): void {
    this.facade.load();
  }
}
