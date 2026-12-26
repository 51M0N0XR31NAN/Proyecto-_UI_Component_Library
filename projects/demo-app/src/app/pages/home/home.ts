import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { Subject, debounceTime, switchMap } from 'rxjs';
import { UiFooter, UiHeader, UiRail, UiSidebar } from 'ui-lib';
import { Category } from '../../core/models/rick-morty.model';
import { RickMortyService } from '../../core/services/rick-morty.services';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, UiHeader, UiRail, UiSidebar, UiFooter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly api = inject(RickMortyService);
  private readonly search$ = new Subject<{ category: string; term: string }>();

  protected readonly suggestions = toSignal(
    this.search$.pipe(
      debounceTime(300),
      switchMap(({ category, term }) => this.api.suggest(category as Category, term)),
    ),
    { initialValue: [] as string[] },
  );

  protected search(query: { category: string; term: string }): void {
    this.search$.next(query);
  }
}