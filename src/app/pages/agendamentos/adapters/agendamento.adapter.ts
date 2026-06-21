import { Agendamento } from '../models/agendamento.models';
import { AgendamentoDto } from '../models/agendamento.dto';

// Converte entre o DTO da API e o modelo de domínio.
export const agendamentoAdapter = {
  toDomain: (dto: AgendamentoDto): Agendamento => ({ id: dto.id }),
  toDto: (model: Agendamento): AgendamentoDto => ({ id: model.id }),
};
