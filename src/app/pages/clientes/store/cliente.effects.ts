import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { ClienteApi } from '../apis/cliente.api';
import { clienteAdapter } from '../adapters/cliente.adapter';
import { ClienteActions } from './cliente.actions';

@Injectable()
export class ClienteEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(ClienteApi);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ClienteActions.load),
      switchMap(() =>
        this.api.list().pipe(
          map((dtos) =>
            ClienteActions.loadSuccess({ clientes: dtos.map(clienteAdapter.toDomain) }),
          ),
          catchError((error) => of(ClienteActions.loadFailure({ error: String(error) }))),
        ),
      ),
    ),
  );
}
