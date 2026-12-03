import { Pipe, PipeTransform, inject } from '@angular/core';
import { LocalizedText } from '../../core/i18n/translations.types';
import { TranslationService } from '../../core/services/translation.service';

@Pipe({
  name: 'localize',
  pure: false,
})
export class LocalizePipe implements PipeTransform {
  private readonly translation = inject(TranslationService);

  transform(value: LocalizedText | undefined | null): string {
    return this.translation.localize(value);
  }
}
