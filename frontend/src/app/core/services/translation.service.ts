import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import es from '../../i18n/es.json';
import en from '../../i18n/en.json';
import cat from '../../i18n/cat.json';
import { stored, store } from './storage';

const TEXTS = { es, cat, en } as const;
export type Lang = keyof typeof TEXTS;
export type Texts = typeof es;

function initialLang(): Lang {
  const saved = stored('lang');
  if (saved && saved in TEXTS) return saved as Lang;
  const browser = navigator.language.split('-')[0];
  if (browser === 'ca') return 'cat';
  return browser === 'es' ? 'es' : 'en';
}

@Injectable({ providedIn: 'root' })
export class TranslationService {
  readonly lang = signal<Lang>(initialLang());
  readonly t = computed<Texts>(() => TEXTS[this.lang()] as Texts);

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      document.documentElement.lang = this.lang() === 'cat' ? 'ca' : this.lang();
      store('lang', this.lang());
      title.setTitle(this.t().meta.title);
      meta.updateTag({ name: 'description', content: this.t().meta.description });
    });
  }

  /** Busca un texto por su clave ('a.b.c'); si no existe, devuelve la clave. */
  translate(key: string): string {
    const value = key.split('.').reduce<unknown>((node, part) => (node as Record<string, unknown> | undefined)?.[part], this.t());
    return typeof value === 'string' ? value : key;
  }
}
