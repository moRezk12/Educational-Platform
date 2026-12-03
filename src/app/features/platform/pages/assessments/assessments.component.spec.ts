import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AssessmentsComponent } from './assessments.component';

describe('AssessmentsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssessmentsComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should start and grade a quiz attempt', () => {
    const fixture = TestBed.createComponent(AssessmentsComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const quiz = component.quizzes()[0];
    component.startQuiz(quiz);
    component.selectOption(quiz.questions[0].id, quiz.questions[0].correctOptionIndex);
    component.submitQuiz();
    fixture.detectChanges();

    expect(component.submittedAttempt()).toBeTruthy();
    expect(component.submittedAttempt()!.correctCount).toBeGreaterThanOrEqual(1);
  });
});
