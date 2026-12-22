import { Injectable, effect, signal } from '@angular/core';
import { stored, store } from './storage';

function initialDark(): boolean {
  const saved = stored('theme');
  if (saved) return saved === 'dark';
  return typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches;
}

@Injectable({ providedIn: 'root' })
export class UiStateService {
  readonly dark = signal(initialDark());
  readonly menu = signal(false);
  readonly privacyOpen = signal(false);

  constructor() {
    effect(() => {
      document.documentElement.classList.toggle('dark', this.dark());
      store('theme', this.dark() ? 'dark' : 'light');
    });
  }
}
