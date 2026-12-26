import { ChangeDetectionStrategy, Component, effect, inject, input, untracked } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UiPostCard } from 'ui-lib';
import { Category } from '../../core/models/rick-morty.model';
import { HistoryService } from '../../core/services/history.service';
import { RickMortyService } from '../../core/services/rick-morty.services';

@Component({
  selector: 'app-catalogo',
  imports: [RouterLink, UiPostCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {
  readonly category = input<Category>('personajes');
  readonly name = input<string>();
  readonly status = input<string>();
  readonly species = input<string>();
  readonly page = input<string>();

  private readonly api = inject(RickMortyService);
  private readonly history = inject(HistoryService);
  private readonly router = inject(Router);
  protected readonly state = this.api.state;

  constructor() {
    effect(() => {
      const query = {
        category: this.category(),
        name: this.name(),
        status: this.status(),
        species: this.species(),
        page: this.current(),
      };
      untracked(() => {
        this.api.load(query);
        const filters = [query.name, query.status, query.species].filter(Boolean).join(', ');
        this.history.add(
          `Consulta de ${query.category}${filters ? ': ' + filters : ''} (página ${query.page})`,
          this.router.url,
        );
      });
    });
  }

  protected current(): number {
    return Number(this.page()) || 1;
  }
}
