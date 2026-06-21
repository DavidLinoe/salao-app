import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { ServicoApi } from '../apis/servico.api';
import { servicoAdapter } from '../adapters/servico.adapter';
import { ServicoActions } from './servico.actions';

@Injectable()
export class ServicoEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(ServicoApi);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ServicoActions.load),
      switchMap(() =>
        this.api.list().pipe(
          map((dtos) =>
            ServicoActions.loadSuccess({ servicos: dtos.map(servicoAdapter.toDomain) }),
          ),
          catchError((error) => of(ServicoActions.loadFailure({ error: String(error) }))),
        ),
      ),
    ),
  );
}
