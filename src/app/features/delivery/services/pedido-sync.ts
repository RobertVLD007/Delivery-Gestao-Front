import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { webSocket } from 'rxjs/webSocket';

import { Pedido } from '../interfaces/pedido';

@Injectable({
  providedIn: 'root',
})
export class PedidoSync {

  private readonly WS_URL = 'ws://localhost:8080/ws/pedidos';
  private readonly API_URL = 'http://localhost:8080/api/pedidos';
  private http: HttpClient = inject(HttpClient);

  private pedidosSubject: BehaviorSubject<Pedido[]> = new BehaviorSubject<Pedido[]>([]);
  public pedidos$: Observable<Pedido[]> = this.pedidosSubject.asObservable();


  constructor() {
    this.conectarWebSocket();
    this.carregarPedidosIniciais();
  }

  private carregarPedidosIniciais() {
    this.http.get<Pedido[]>(`${this.API_URL}/ativos`).subscribe(pedidos => {
      this.pedidosSubject.next(pedidos);
    });
  }

  private conectarWebSocket() {
    const socket = webSocket<Pedido>(this.WS_URL);
    socket.subscribe(pedido => {
      const currentPedidos = this.pedidosSubject.value;
      this.pedidosSubject.next([...currentPedidos, pedido]);
    });
    socket.subscribe({
      error: (err) => {
        console.error('Erro na conexão WebSocket:', err);
        setTimeout(() => this.conectarWebSocket(), 5000);
      }
    });
  }

  // Ações HTTP
  vincularMotoboy(pedidoId: string, motoboyId: number) {
    return this.http.patch(`${this.API_URL}/${pedidoId}/vincular?motoboyId=${motoboyId}`, {});
  }

  travarPedido(pedidoId: string) {
    return this.http.patch(`${this.API_URL}/${pedidoId}/travar`, {});
  }

  destravarPedido(pedidoId: string) {
    return this.http.patch(`${this.API_URL}/${pedidoId}/destravar`, {});
  }

}
