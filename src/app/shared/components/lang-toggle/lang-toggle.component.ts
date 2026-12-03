import { Component, inject } from '@angular/core';
import { TranslationService } from '../../../core/services';

@Component({
  selector: 'app-lang-toggle',
  imports: [],
  templateUrl: './lang-toggle.component.html',
  styleUrl: './lang-toggle.component.css',
})
export class LangToggleComponent {
  readonly translation = inject(TranslationService);
}
