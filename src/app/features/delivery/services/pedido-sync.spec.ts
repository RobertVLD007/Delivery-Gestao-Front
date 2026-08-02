import { TestBed } from '@angular/core/testing';

import { PedidoSync } from './pedido-sync';

describe('PedidoSync', () => {
  let service: PedidoSync;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PedidoSync);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
