import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { STORAGE_KEYS } from '../config/app.config.constants';
import { AR_TRANSLATIONS } from '../i18n/ar';
import { EN_TRANSLATIONS } from '../i18n/en';
import { LocalizedText, SupportedLang, TranslationDictionary } from '../i18n/translations.types';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private readonly document = inject(DOCUMENT);
  private readonly langSignal = signal<SupportedLang>(this.getInitialLang());

  private readonly dictionaries: Record<SupportedLang, TranslationDictionary> = {
    ar: AR_TRANSLATIONS,
    en: EN_TRANSLATIONS,
  };

  readonly lang = this.langSignal.asReadonly();
  readonly isRtl = computed(() => this.langSignal() === 'ar');
  readonly dictionary = computed(() => this.dictionaries[this.langSignal()]);

  constructor() {
    this.applyDocumentAttributes(this.langSignal());
  }

  toggleLanguage(): void {
    const next: SupportedLang = this.langSignal() === 'ar' ? 'en' : 'ar';
    this.setLanguage(next);
  }

  setLanguage(lang: SupportedLang): void {
    this.langSignal.set(lang);
    this.applyDocumentAttributes(lang);
    this.safeSetStorage(lang);
  }

  /**
   * Resolves a dot-separated translation key such as 'NAV.HOME'.
   */
  translate(key: string): string {
    const dict = this.dictionary() as unknown as Record<string, Record<string, string>>;
    const segments = key.split('.');
    if (segments.length === 2) {
      const [group, item] = segments;
      return dict[group]?.[item] ?? key;
    }
    return key;
  }

  /**
   * Resolves a bilingual model field { ar, en } based on active language.
   */
  localize(text: LocalizedText | undefined | null): string {
    if (!text) return '';
    return text[this.langSignal()];
  }

  private applyDocumentAttributes(lang: SupportedLang): void {
    const root = this.document?.documentElement;
    if (!root) return;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  private getInitialLang(): SupportedLang {
    try {
      const saved = globalThis.localStorage?.getItem(STORAGE_KEYS.LANG);
      if (saved === 'ar' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'ar';
  }

  private safeSetStorage(lang: SupportedLang): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEYS.LANG, lang);
    } catch {
      // Ignore storage errors
    }
  }
}
