import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService, TranslationService } from './core/services';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly themeService = inject(ThemeService);
  private readonly translationService = inject(TranslationService);

  constructor() {
    // Ensure initial theme and direction attributes are applied on bootstrap
    void this.themeService.mode();
    void this.translationService.lang();
  }
}
