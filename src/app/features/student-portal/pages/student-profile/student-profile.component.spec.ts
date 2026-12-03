import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../../../core/services';
import { StudentProfileComponent } from './student-profile.component';

describe('StudentProfileComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentProfileComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should update student profile on save', () => {
    const auth = TestBed.inject(AuthService);
    auth.loginAsDemoStudent();

    const fixture = TestBed.createComponent(StudentProfileComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.fullName.set('Omar Updated');
    component.saveProfile();

    expect(auth.studentProfile()?.fullName).toBe('Omar Updated');
  });
});
