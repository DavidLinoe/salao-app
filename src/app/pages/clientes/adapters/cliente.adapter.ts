import { Cliente } from '../models/cliente.models';
import { ClienteDto } from '../models/cliente.dto';

// Converte entre o DTO da API e o modelo de domínio.
export const clienteAdapter = {
  toDomain: (dto: ClienteDto): Cliente => ({ id: dto.id }),
  toDto: (model: Cliente): ClienteDto => ({ id: model.id }),
};
