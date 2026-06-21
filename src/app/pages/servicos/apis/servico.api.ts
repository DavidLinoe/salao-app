import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../shared/services/api/api.service';
import { ServicoDto } from '../models/servico.dto';

// Acesso HTTP ao recurso de servicos.
@Injectable({ providedIn: 'root' })
export class ServicoApi {
  private readonly api = inject(ApiService);
  private readonly resource = 'servicos';

  list(): Observable<ServicoDto[]> {
    return this.api.get<ServicoDto[]>(this.resource);
  }
}
