import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class UiButton {
  // Signals API
  /** Texto visible del botón (obligatorio). */
  readonly label = input.required<string>();
  /** Estilo visual del botón. */
  readonly variant = input<ButtonVariant>('primary');
  /** Tamaño del botón. */
  readonly size = input<ButtonSize>('md');
  /** Deshabilita el botón. */
  readonly disabled = input(false);

  /** Se emite al hacer clic si no está deshabilitado. */
  readonly clicked = output<void>();

  // Clases calculadas
  /** Clases CSS calculadas según variante y tamaño. */
  readonly buttonClasses = computed(() => {
    const base =
      'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants: Record<ButtonVariant, string> = {
      primary: 'bg-neon-green text-royal-deep hover:bg-neon-blue focus:ring-neon-blue',
      secondary: 'bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-400',
      outline: 'border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 focus:ring-indigo-500',
      ghost: 'text-slate-700 hover:bg-slate-100 focus:ring-slate-400',
      accent: 'bg-lime-400 text-slate-900 hover:bg-lime-300 focus:ring-lime-500',
    };

    const sizes: Record<ButtonSize, string> = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-6 py-3 text-base',
    };

    return `${base} ${variants[this.variant()]} ${sizes[this.size()]}`;
  });

  /** Maneja el clic y emite `clicked`. */
  onClick(): void {
    if (!this.disabled()) {
      this.clicked.emit();
    }
  }
}