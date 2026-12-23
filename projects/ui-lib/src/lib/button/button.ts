import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary';

@Component({
  selector: 'ui-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" [class]="classes()" [disabled]="disabled()" (click)="pressed.emit()">
      <ng-content />
    </button>
  `,
})
export class Button {
  readonly variant = input<ButtonVariant>('primary');
  readonly disabled = input(false);
  readonly pressed = output<void>();

  private readonly variants: Record<ButtonVariant, string> = {
    primary: 'bg-emerald-700 text-white hover:bg-emerald-800',
    secondary: 'bg-slate-200 text-slate-900 hover:bg-slate-300',
  };

  protected readonly classes = computed(
    () => `rounded-md px-4 py-2 font-medium disabled:opacity-50 ${this.variants[this.variant()]}`,
  );
}