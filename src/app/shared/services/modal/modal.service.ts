import { Injectable, Type, signal } from '@angular/core';

// Controla qual componente é exibido dentro do modal global.
@Injectable({ providedIn: 'root' })
export class ModalService {
  readonly current = signal<Type<unknown> | null>(null);

  open(component: Type<unknown>): void {
    this.current.set(component);
  }

  close(): void {
    this.current.set(null);
  }
}
