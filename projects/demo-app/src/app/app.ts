import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Button } from 'ui-lib';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button],
  template: `
    <main class="p-8">
      <ui-button (pressed)="increment()">Clics: {{ count() }}</ui-button>
    </main>
  `,
})
export class App {
  protected readonly count = signal(0);

  protected increment(): void {
    this.count.update((value) => value + 1);
  }
}