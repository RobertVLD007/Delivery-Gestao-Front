import { Component, inject } from '@angular/core';
import { NgClass, AsyncPipe } from '@angular/common';

import { PedidoSync } from '../../services/pedido-sync';

@Component({
  selector: 'app-atendente',
  imports: [NgClass, AsyncPipe],
  templateUrl: './atendente.html',
  styleUrl: './atendente.css',
})
export class Atendente {
  pedidoService = inject(PedidoSync);

  travar(id: string) {
    this.pedidoService.travarPedido(id).subscribe();
  }

  destravar(id: string) {
    this.pedidoService.destravarPedido(id).subscribe();
  }
}
