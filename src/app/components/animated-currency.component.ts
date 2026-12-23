import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, effect, inject, input, signal, untracked } from '@angular/core';

@Component({
  selector: 'app-animated-currency',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span>{{ formatted() }}</span>`
})
export class AnimatedCurrencyComponent {
  readonly value = input.required<number>();
  private readonly platformId = inject(PLATFORM_ID);

  private readonly displayValue = signal<number>(0);
  private initialized = false;

  readonly formatted = computed(() =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(this.displayValue())
  );

  constructor() {
    effect((onCleanup) => {
      const target = this.value();

      if (!this.initialized) {
        this.initialized = true;
        this.displayValue.set(target);
        return;
      }

      if (!isPlatformBrowser(this.platformId) || typeof requestAnimationFrame !== 'function') {
        this.displayValue.set(target);
        return;
      }

      const start = untracked(() => this.displayValue());
      if (Math.abs(target - start) < 0.005) {
        this.displayValue.set(target);
        return;
      }

      const durationMs = 280;
      const startTime = performance.now();
      let frameId = 0;

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        this.displayValue.set(start + (target - start) * eased);

        if (progress < 1) {
          frameId = requestAnimationFrame(step);
        } else {
          this.displayValue.set(target);
        }
      };

      frameId = requestAnimationFrame(step);
      onCleanup(() => cancelAnimationFrame(frameId));
    });
  }
}
