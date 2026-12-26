import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'ui-rail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class:
      'fixed bottom-0 inset-x-0 z-40 bg-royal-deep border-t border-neon-blue/40 md:static md:w-20 md:shrink-0 md:border-t-0 md:border-r',
  },
  imports: [RouterLink],
  templateUrl: './rail.html',
})
export class UiRail {
  protected readonly items = [
    { icon: '⌂', label: 'Inicio', path: '/' },
    { icon: '✦', label: 'Explora', path: '/explora' },
    { icon: '★', label: 'Personajes', path: '/personajes' },
    { icon: '⋯', label: 'Episodios', path: '/episodios' },
    { icon: '↺', label: 'Historial', path: '/historial' },
  ];
}