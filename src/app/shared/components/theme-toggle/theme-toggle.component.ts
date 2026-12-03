import { Component, inject } from '@angular/core';
import { ThemeService, TranslationService } from '../../../core/services';

@Component({
  selector: 'app-theme-toggle',
  imports: [],
  templateUrl: './theme-toggle.component.html',
  styleUrl: './theme-toggle.component.css',
})
export class ThemeToggleComponent {
  readonly themeService = inject(ThemeService);
  private readonly translation = inject(TranslationService);

  get ariaLabel(): string {
    return this.themeService.isDark()
      ? this.translation.translate('COMMON.LIGHT_MODE')
      : this.translation.translate('COMMON.DARK_MODE');
  }
}
