import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostCardData, UiButton, UiPostCard } from 'ui-lib';
import { RickMortyService } from '../../core/services/rick-morty.services';
@Component({
  selector: 'app-explora',
  standalone: true,
  imports: [RouterLink, UiPostCard, UiButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './explorer.html',
  styleUrl: './explorer.css',
})
export class Explora {
    private readonly api = inject(RickMortyService);
    protected readonly characters = signal<PostCardData[]>([]);
    protected readonly loading = signal(false);
    protected readonly failed = signal(false);
    constructor() {
      this.loadRandomCharacters();
    }

      protected loadRandomCharacters(): void {
    this.loading.set(true);
    this.failed.set(false);
    this.api.getRandomCharacters(4).subscribe({
      next: (items) => {
        this.characters.set(items);
        this.loading.set(false);
      },
      error: () => {
        this.failed.set(true);
        this.loading.set(false);
      },
    });
  }
}
