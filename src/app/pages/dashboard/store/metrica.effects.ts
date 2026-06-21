import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { MetricaApi } from '../apis/metrica.api';
import { metricaAdapter } from '../adapters/metrica.adapter';
import { MetricaActions } from './metrica.actions';

@Injectable()
export class MetricaEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(MetricaApi);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MetricaActions.load),
      switchMap(() =>
        this.api.list().pipe(
          map((dtos) =>
            MetricaActions.loadSuccess({ dashboard: dtos.map(metricaAdapter.toDomain) }),
          ),
          catchError((error) => of(MetricaActions.loadFailure({ error: String(error) }))),
        ),
      ),
    ),
  );
}
