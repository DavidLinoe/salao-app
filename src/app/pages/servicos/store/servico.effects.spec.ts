import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Actions } from '@ngrx/effects';
import { ServicoEffects } from './servico.effects';
import { ServicoApi } from '../apis/servico.api';

describe('ServicoEffects', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ServicoEffects,
        { provide: Actions, useValue: of() },
        { provide: ServicoApi, useValue: { list: () => of([]) } },
      ],
    });
  });

  it('é criado', () => {
    expect(TestBed.inject(ServicoEffects)).toBeTruthy();
  });
});
