import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-explora',
  imports: [RouterLink],
  template: `<h1 class="text-3xl font-bold mb-4">Explora</h1>
    <div class="flex gap-4 underline">
      <a routerLink="/personajes">Personajes</a>
      <a routerLink="/ubicaciones">Ubicaciones</a>
      <a routerLink="/episodios">Episodios</a>
    </div>`,
})
export class Explora {}