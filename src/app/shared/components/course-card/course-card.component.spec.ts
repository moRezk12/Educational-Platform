import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { MOCK_COURSES } from '../../../core/data/mock-data';
import { AuthService } from '../../../core/services';
import { CourseCardComponent } from './course-card.component';

describe('CourseCardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseCardComponent],
      providers: [
        provideRouter([
          { path: 'auth/login', component: CourseCardComponent },
          { path: 'courses/:id', component: CourseCardComponent },
        ]),
      ],
    }).compileComponents();
  });

  it('should display course title and discounted price, and redirect unauthenticated enroll to login', () => {
    TestBed.inject(AuthService).logout();
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate');

    const fixture = TestBed.createComponent(CourseCardComponent);
    fixture.componentRef.setInput('course', MOCK_COURSES[0]);
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain(MOCK_COURSES[0].title.ar);
    expect(text).toContain('280');

    fixture.componentInstance.handleEnrollClick();
    expect(navSpy).toHaveBeenCalledWith(['/auth/login'], {
      queryParams: { returnUrl: `/courses/${MOCK_COURSES[0].id}`, enroll: '1' },
    });
  });
});
