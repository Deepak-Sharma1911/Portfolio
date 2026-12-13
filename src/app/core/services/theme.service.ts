import { Inject, Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
/** Browser chrome colour for each theme (matches the page background token) */
const THEME_COLOR: Record<Theme, string> = { dark: '#141311', light: '#FFFBF6' };

/**
 * The one place that knows the current theme. It reads what the inline
 * script in index.html already applied, switches themes by setting
 * data-theme on <html> (every colour is a CSS variable keyed off it), and
 * remembers the choice in localStorage. Dark is the default.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly theme = new BehaviorSubject<Theme>(this.initial());
  readonly theme$ = this.theme.asObservable();

  constructor(@Inject(DOCUMENT) private document: Document) {
    this.apply(this.theme.value, false);
  }

  get current(): Theme {
    return this.theme.value;
  }

  setTheme(theme: Theme) {
    if (theme === this.theme.value) { return; }
    this.apply(theme, true);
    this.theme.next(theme);
    try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* storage may be blocked; the switch still works */ }
  }

  toggle() {
    this.setTheme(this.theme.value === 'dark' ? 'light' : 'dark');
  }

  private initial(): Theme {
    const fromPage = typeof document !== 'undefined' ? document.documentElement.getAttribute('data-theme') : null;
    return fromPage === 'light' ? 'light' : 'dark';
  }

  private apply(theme: Theme, animate: boolean) {
    const root = this.document.documentElement;
    const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Let colours glide for a moment while switching, unless the visitor prefers less motion
    if (animate && !reduced) {
      root.classList.add('theme-transition');
      setTimeout(() => root.classList.remove('theme-transition'), 300);
    }
    root.setAttribute('data-theme', theme);
    this.document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  }
}
