import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostCardData, UiFooter, UiHeader, UiPostCard, UiRail, UiSidebar } from 'ui-lib';
import { Category, DATA } from '../home/data';

@Component({
  selector: 'app-catalogo',
  imports: [RouterLink, UiHeader, UiPostCard, UiSidebar, UiFooter, UiRail],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalogo.html',
})
export class Catalogo {
  readonly category = input<Category>('personajes');
  readonly name = input<string>();
  readonly status = input<string>();
  readonly species = input<string>();

  protected readonly cards = computed<PostCardData[]>(() => {
    const term = this.name()?.toLowerCase() ?? '';
    const status = this.status();
    const species = this.species();
    return DATA[this.category()]
      .filter(
        (i) =>
          i.name.toLowerCase().includes(term) &&
          (!status || i.status === status) &&
          (!species || i.species === species),
      )
      .map((i) => ({
        id: i.id,
        title: i.name,
        category: i.kind,
        excerpt: i.detail,
        date: '',
      }));
  });
}