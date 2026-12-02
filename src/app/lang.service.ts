import { Injectable, computed, effect, signal } from '@angular/core';
import { Lang, T } from './data/content';

/** Current language (fr / en), remembered between visits. */
@Injectable({ providedIn: 'root' })
export class LangService {
  readonly lang = signal<Lang>(this.initial());
  readonly isFr = computed(() => this.lang() === 'fr');

  constructor() {
    effect(() => {
      const l = this.lang();
      document.documentElement.lang = l;
      try {
        localStorage.setItem('lang', l);
      } catch {
        /* storage unavailable */
      }
    });
  }

  /** Translate a { fr, en } pair. */
  t(v: T): string {
    return v[this.lang()];
  }

  toggle(): void {
    this.lang.update((l) => (l === 'fr' ? 'en' : 'fr'));
  }

  private initial(): Lang {
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'fr' || saved === 'en') return saved;
    } catch {
      /* storage unavailable */
    }
    return navigator.language?.startsWith('en') ? 'en' : 'fr';
  }
}
