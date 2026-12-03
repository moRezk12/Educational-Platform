import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AssessmentService } from '../../../../core/services';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-student-results',
  imports: [RouterLink, TranslatePipe, LocalizePipe],
  templateUrl: './student-results.component.html',
  styleUrl: './student-results.component.css',
})
export class StudentResultsComponent {
  private readonly assessmentService = inject(AssessmentService);
  readonly attempts = this.assessmentService.myAttempts;
}
