import { DOCUMENT } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type AmbienceTheme = 'day' | 'night';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);

  readonly theme = signal<AmbienceTheme>(this.detectMiamiTheme());

  constructor() {
    effect(() => {
      const current = this.theme();
      if (isPlatformBrowser(this.platformId)) {
        this.document.documentElement.setAttribute('data-ambience', current);
      }
    });
  }

  toggle(): void {
    this.theme.update((current) => (current === 'day' ? 'night' : 'day'));
  }

  private detectMiamiTheme(): AmbienceTheme {
    try {
      const hourStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        hour: 'numeric',
        hour12: false
      }).format(new Date());
      const hour = Number.parseInt(hourStr, 10);
      if (!Number.isNaN(hour) && (hour >= 19 || hour < 7)) {
        return 'night';
      }
    } catch {
      // Fallback to day mode if timezone formatting is unavailable
    }
    return 'day';
  }
}
