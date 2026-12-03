import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { STORAGE_KEYS } from '../config/app.config.constants';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly modeSignal = signal<ThemeMode>(this.getInitialTheme());

  readonly mode = this.modeSignal.asReadonly();
  readonly isDark = computed(() => this.modeSignal() === 'dark');

  constructor() {
    this.applyTheme(this.modeSignal());
  }

  toggleTheme(): void {
    const next: ThemeMode = this.modeSignal() === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
  }

  setTheme(mode: ThemeMode): void {
    this.modeSignal.set(mode);
    this.applyTheme(mode);
    this.safeSetStorage(mode);
  }

  private applyTheme(mode: ThemeMode): void {
    const root = this.document?.documentElement;
    if (!root) return;
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }

  private getInitialTheme(): ThemeMode {
    try {
      const saved = globalThis.localStorage?.getItem(STORAGE_KEYS.THEME);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
      if (globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // Ignore storage errors in restricted/SSR environments
    }
    return 'light';
  }

  private safeSetStorage(mode: ThemeMode): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEYS.THEME, mode);
    } catch {
      // Ignore storage errors
    }
  }
}
