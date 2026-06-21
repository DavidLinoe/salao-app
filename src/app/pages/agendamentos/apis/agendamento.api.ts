import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../shared/services/api/api.service';
import { AgendamentoDto } from '../models/agendamento.dto';

// Acesso HTTP ao recurso de agendamentos.
@Injectable({ providedIn: 'root' })
export class AgendamentoApi {
  private readonly api = inject(ApiService);
  private readonly resource = 'agendamentos';

  list(): Observable<AgendamentoDto[]> {
    return this.api.get<AgendamentoDto[]>(this.resource);
  }
}
