import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { AgendamentoApi } from '../apis/agendamento.api';
import { agendamentoAdapter } from '../adapters/agendamento.adapter';
import { AgendamentoActions } from './agendamento.actions';

@Injectable()
export class AgendamentoEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(AgendamentoApi);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AgendamentoActions.load),
      switchMap(() =>
        this.api.list().pipe(
          map((dtos) =>
            AgendamentoActions.loadSuccess({ agendamentos: dtos.map(agendamentoAdapter.toDomain) }),
          ),
          catchError((error) => of(AgendamentoActions.loadFailure({ error: String(error) }))),
        ),
      ),
    ),
  );
}
