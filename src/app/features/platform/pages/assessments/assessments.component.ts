import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Quiz, QuizAttempt } from '../../../../core/models';
import { AssessmentService } from '../../../../core/services';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-assessments',
  imports: [TranslatePipe, LocalizePipe],
  templateUrl: './assessments.component.html',
  styleUrl: './assessments.component.css',
})
export class AssessmentsComponent {
  private readonly route = inject(ActivatedRoute);
  readonly assessmentService = inject(AssessmentService);

  readonly quizzes = this.assessmentService.quizzes;
  readonly activeQuiz = signal<Quiz | null>(this.resolveInitialQuiz());
  readonly selectedAnswers = signal<Record<string, number>>({});
  readonly submittedAttempt = signal<QuizAttempt | null>(null);

  private resolveInitialQuiz(): Quiz | null {
    const id = this.route.snapshot.queryParamMap.get('quizId');
    if (!id) return null;
    return this.assessmentService.getQuizById(id) ?? null;
  }

  startQuiz(quiz: Quiz): void {
    this.activeQuiz.set(quiz);
    this.selectedAnswers.set({});
    this.submittedAttempt.set(null);
  }

  selectOption(questionId: string, optionIndex: number): void {
    this.selectedAnswers.update((curr) => ({ ...curr, [questionId]: optionIndex }));
  }

  submitQuiz(): void {
    const quiz = this.activeQuiz();
    if (!quiz) return;
    this.assessmentService.submitQuiz(quiz.id, this.selectedAnswers()).subscribe((res) => {
      this.submittedAttempt.set(res.data);
    });
  }

  exitQuiz(): void {
    this.activeQuiz.set(null);
    this.submittedAttempt.set(null);
  }
}
