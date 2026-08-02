import type { Motoboy } from "./motoboy";

export interface Pedido {
  id: string;
  shortCode: string;
  nomeCliente: string;
  enderecoCompleto: string;
  bairro: string;
  status: 'AGUARDANDO_ENTREGADOR' | 'MOTOBOY_VINCULADO' | 'EM_ROTA' | 'FINALIZADO';
  motoboy?: Motoboy;
  lockedByAttendant: boolean;
}
