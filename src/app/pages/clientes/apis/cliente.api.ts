import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../shared/services/api/api.service';
import { ClienteDto } from '../models/cliente.dto';

// Acesso HTTP ao recurso de clientes.
@Injectable({ providedIn: 'root' })
export class ClienteApi {
  private readonly api = inject(ApiService);
  private readonly resource = 'clientes';

  list(): Observable<ClienteDto[]> {
    return this.api.get<ClienteDto[]>(this.resource);
  }
}
