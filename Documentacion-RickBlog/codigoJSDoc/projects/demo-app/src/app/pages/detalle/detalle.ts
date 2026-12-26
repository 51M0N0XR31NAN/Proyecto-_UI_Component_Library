import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap, tap } from 'rxjs';
import { Category, Detail } from '../../core/models/rick-morty.model';
import { HistoryService } from '../../core/services/history.service';
import { RickMortyService } from '../../core/services/rick-morty.services';

interface View {
  data?: Detail;
  error?: boolean;
}

@Component({
  selector: 'app-detalle',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './detalle.html',
})
export class Detalle {
  /** Tipo de recurso de la ficha. */
  readonly category = input.required<Category>();
  /** Identificador en la API. */
  readonly id = input.required<string>();
  private readonly api = inject(RickMortyService);
  private readonly history = inject(HistoryService);
  private readonly params = computed(() => ({ category: this.category(), id: this.id() }));

  protected readonly view = toSignal(
    toObservable(this.params).pipe(
      switchMap(({ category, id }) =>
        this.api.getDetail(category, id).pipe(
          tap((d) => this.history.add(`Ficha: ${d.title}`, `/detalle/${category}/${id}`)),
          map((data): View => ({ data })),
          catchError(() => of<View>({ error: true })),
          startWith<View>({}),
        ),
      ),
    ),
    { initialValue: {} as View },
  );
}
