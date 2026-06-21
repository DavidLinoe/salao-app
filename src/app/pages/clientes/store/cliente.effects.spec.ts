import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Actions } from '@ngrx/effects';
import { ClienteEffects } from './cliente.effects';
import { ClienteApi } from '../apis/cliente.api';

describe('ClienteEffects', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ClienteEffects,
        { provide: Actions, useValue: of() },
        { provide: ClienteApi, useValue: { list: () => of([]) } },
      ],
    });
  });

  it('é criado', () => {
    expect(TestBed.inject(ClienteEffects)).toBeTruthy();
  });
});
