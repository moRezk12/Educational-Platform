import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../../../core/services';
import { StudentResultsComponent } from './student-results.component';

describe('StudentResultsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentResultsComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render quiz attempts table for demo student', () => {
    TestBed.inject(AuthService).loginAsDemoStudent();
    const fixture = TestBed.createComponent(StudentResultsComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBeGreaterThan(0);
  });
});
