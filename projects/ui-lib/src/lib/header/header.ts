import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';

@Component({
  selector: 'ui-header',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
})
export class UiHeader {
  private readonly router = inject(Router);
  readonly logoText = input('Rick y Morty');
  readonly logoSrc = input('img/logo.png');
  /** Sugerencias para el buscador. */
  readonly suggestions = input<string[]>([]);
  /** Se emite al escribir en el buscador. */
  readonly searchChange = output<{ category: string; term: string }>();

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );
  private readonly tree = computed(() => this.router.parseUrl(this.url()));
  protected readonly term = computed(() => this.tree().queryParams['name'] ?? '');
  protected readonly category = computed(() => {
    const path = this.tree().root.children['primary']?.segments[0]?.path ?? '';
    return ['personajes', 'ubicaciones', 'episodios'].includes(path) ? path : '';
  });

  protected go(category: string, name = ''): void {
    void this.router.navigate(['/', category], {
      queryParams: { name: name.trim() || null },
    });
  }
}