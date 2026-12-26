import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Inicio } from './pages/inicio/inicio';
import { Explora } from './pages/explorer/explorer';
import { Catalogo } from './pages/catalogo/catalogo';
import { Detalle } from './pages/detalle/detalle';
import { Historial } from './pages/historial/historial';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    children: [
      { path: '', component: Inicio, pathMatch: 'full' },
      { path: 'explora', component: Explora },
      { path: 'personajes', component: Catalogo, data: { category: 'personajes' } },
      { path: 'ubicaciones', component: Catalogo, data: { category: 'ubicaciones' } },
      { path: 'episodios', component: Catalogo, data: { category: 'episodios' } },
      { path: 'detalle/:category/:id', component: Detalle },
      { path: 'historial', component: Historial },
    ],
  },
  { path: '**', redirectTo: '' },
];