import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../../../core/services';
import { StudentCoursesComponent } from './student-courses.component';

describe('StudentCoursesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentCoursesComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should display enrolled courses for demo student', () => {
    TestBed.inject(AuthService).loginAsDemoStudent();
    const fixture = TestBed.createComponent(StudentCoursesComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('app-course-card').length).toBeGreaterThan(0);
  });
});
