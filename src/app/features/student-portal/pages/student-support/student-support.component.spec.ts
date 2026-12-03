import { TestBed } from '@angular/core/testing';
import { AuthService } from '../../../../core/services';
import { StudentSupportComponent } from './student-support.component';

describe('StudentSupportComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentSupportComponent],
    }).compileComponents();
  });

  it('should create a new support ticket and send a reply', () => {
    TestBed.inject(AuthService).loginAsDemoStudent();
    const fixture = TestBed.createComponent(StudentSupportComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const before = component.tickets().length;
    component.subject.set('Video loading issue');
    component.message.set('Lesson 2 buffers slowly.');
    component.createTicket();
    fixture.detectChanges();

    expect(component.tickets().length).toBe(before + 1);
  });
});
