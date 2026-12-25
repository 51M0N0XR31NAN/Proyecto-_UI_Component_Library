import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'ui-rail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'hidden md:block w-20 shrink-0 bg-slate-100' },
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