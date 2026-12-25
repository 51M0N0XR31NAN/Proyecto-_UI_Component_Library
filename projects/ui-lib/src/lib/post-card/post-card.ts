import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface PostCardData {
  id: number;
  title: string;
  excerpt: string;
  imageUrl?: string;
  category: string;
  date: string;
  author?: string;
}

@Component({
  selector: 'ui-post-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './post-card.html',
})
export class UiPostCard {
  readonly post = input.required<PostCardData>();
}