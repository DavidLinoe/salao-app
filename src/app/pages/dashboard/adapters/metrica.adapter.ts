import { Metrica } from '../models/metrica.models';
import { MetricaDto } from '../models/metrica.dto';

// Converte entre o DTO da API e o modelo de domínio.
export const metricaAdapter = {
  toDomain: (dto: MetricaDto): Metrica => ({ id: dto.id }),
  toDto: (model: Metrica): MetricaDto => ({ id: model.id }),
};
