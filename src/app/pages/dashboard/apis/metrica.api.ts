import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../shared/services/api/api.service';
import { MetricaDto } from '../models/metrica.dto';

// Acesso HTTP ao recurso de dashboard.
@Injectable({ providedIn: 'root' })
export class MetricaApi {
  private readonly api = inject(ApiService);
  private readonly resource = 'dashboard';

  list(): Observable<MetricaDto[]> {
    return this.api.get<MetricaDto[]>(this.resource);
  }
}
