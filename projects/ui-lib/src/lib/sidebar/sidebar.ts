import { ChangeDetectionStrategy, Component} from '@angular/core';
import { RouterLink } from '@angular/router'; 

@Component({
  selector: 'ui-sidebar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './sidebar.html',
})
export class UiSidebar {
  protected readonly groups = [
    { title: 'Explorar', path: '/', links: [
      { label: 'Personajes', path: '/personajes', query: {} },
      { label: 'Ubicaciones', path: '/ubicaciones', query: {} },
      { label: 'Episodios', path: '/episodios', query: {} },
    ] },
    { title: 'Estado', path: '/personajes', links: [
      { label: 'Vivos', path: '/personajes', query: { status: 'alive' } },
      { label: 'Muertos', path: '/personajes', query: { status: 'dead' } },
      { label: 'Desconocido', path: '/personajes', query: { status: 'unknown' } },
    ] },
    { title: 'Especie', path: '/personajes', links: [
      { label: 'Humanos', path: '/personajes', query: { species: 'human' } },
      { label: 'Alienígenas', path: '/personajes', query: { species: 'alien' } },
    ] },
  ];
}
