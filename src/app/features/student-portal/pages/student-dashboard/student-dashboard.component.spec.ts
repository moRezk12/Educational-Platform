import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../../../core/services';
import { StudentDashboardComponent } from './student-dashboard.component';

describe('StudentDashboardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentDashboardComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render student dashboard stats after demo login', () => {
    const auth = TestBed.inject(AuthService);
    auth.loginAsDemoStudent();

    const fixture = TestBed.createComponent(StudentDashboardComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('عمر طارق محمود');
  });
});
