import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { ServicoFacade } from '../facades/servico.facade';
import { ServicoListComponent } from '../components/servico-list/servico-list.component';

// Container (smart component) da feature servicos.
@Component({
  selector: 'app-servico',
  imports: [ServicoListComponent],
  templateUrl: './servico.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicoComponent implements OnInit {
  protected readonly facade = inject(ServicoFacade);

  ngOnInit(): void {
    this.facade.load();
  }
}
