import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { AsyncPipe } from '@angular/common';

import { PedidoSync } from '../../services/pedido-sync';

@Component({
  selector: 'app-motoboy',
  imports: [NgClass, AsyncPipe],
  templateUrl: './motoboy.html',
  styleUrl: './motoboy.css',
})
export class Motoboy {
  pedidoService = inject(PedidoSync);

  public assumirPedido(pedidoId: string, motoboyId: number) {
    this.pedidoService.vincularMotoboy(pedidoId, motoboyId).subscribe({
      next: () => {
        console.log(`Pedido ${pedidoId} vinculado ao motoboy ${motoboyId}`);
      },
      error: (err) => {
        console.error('Erro ao vincular pedido:', err);
      }
    });
  }
}
