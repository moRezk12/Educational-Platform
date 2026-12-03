import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../../../core/services';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideRouter([
          { path: 'student', component: LoginComponent },
          { path: 'admin', component: LoginComponent },
        ]),
      ],
    }).compileComponents();
  });

  it('should sign in demo student and teacher', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;
    const auth = TestBed.inject(AuthService);
    fixture.detectChanges();

    component.loginDemoStudent();
    expect(auth.isStudent()).toBe(true);

    component.loginDemoTeacher();
    expect(auth.isTeacher()).toBe(true);
  });
});
