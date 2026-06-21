import { Servico } from '../models/servico.models';
import { ServicoDto } from '../models/servico.dto';

// Converte entre o DTO da API e o modelo de domínio.
export const servicoAdapter = {
  toDomain: (dto: ServicoDto): Servico => ({ id: dto.id }),
  toDto: (model: Servico): ServicoDto => ({ id: model.id }),
};
