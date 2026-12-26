import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
export type PostCardStatus = 'alive' | 'dead' | 'unknown';
export type PostCardVariant = 'default' | 'horizontal';
export interface PostCardDetail {
  label: string;
  value: string;
}
export interface PostCardData {
  id: number;
  title: string;
  excerpt: string;
  imageUrl?: string;
  imageAlt?: string;
  category: string;
  date: string;
  author?: string;
  status?: PostCardStatus;
  statusText?: string;
  details?: PostCardDetail[];
  variant?: PostCardVariant;
}
const STATUS_DOT_CLASSES: Record<PostCardStatus, string> = {
  alive: 'bg-emerald-500',
  dead: 'bg-rose-500',
  unknown: 'bg-slate-400',
};
@Component({
  selector: 'ui-post-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './post-card.html',
})
export class UiPostCard {
  /** Datos de la tarjeta (obligatorio). */
  readonly post = input.required<PostCardData>();
  /** Texto que se muestra cuando no hay imagen (variante horizontal). */
  readonly placeholderText = input('Espacio para imagen');
  protected readonly statusDotClass = computed(() => {
    const status = this.post().status ?? 'unknown';
    return `w-2.5 h-2.5 rounded-full shrink-0 ${STATUS_DOT_CLASSES[status]}`;
  });
}
