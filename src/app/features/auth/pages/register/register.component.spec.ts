import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../../../core/services';
import { RegisterComponent } from './register.component';

describe('RegisterComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [provideRouter([{ path: 'student', component: RegisterComponent }])],
    }).compileComponents();
  });

  it('should register a new student account', () => {
    const fixture = TestBed.createComponent(RegisterComponent);
    const component = fixture.componentInstance;
    const auth = TestBed.inject(AuthService);
    fixture.detectChanges();

    component.fullName.set('Sara Ali');
    component.email.set('sara@student.edu');
    component.password.set('123456');
    component.submitRegister();

    expect(auth.isStudent()).toBe(true);
    expect(auth.studentProfile()?.email).toBe('sara@student.edu');
  });
});
