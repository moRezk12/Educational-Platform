import { TestBed } from '@angular/core/testing';
import { AuthService } from '../../../../core/services';
import { AdminSupportComponent } from './admin-support.component';

describe('AdminSupportComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminSupportComponent],
    }).compileComponents();
  });

  it('should reply to a student support ticket as teacher', () => {
    TestBed.inject(AuthService).loginAsDemoTeacher();
    const fixture = TestBed.createComponent(AdminSupportComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const ticket = component.selectedTicket()!;
    const beforeCount = ticket.messages.length;
    component.replyText.set('تم تفعيل اشتراكك بنجاح!');
    component.sendTeacherReply();
    fixture.detectChanges();

    expect(component.selectedTicket()!.messages.length).toBe(beforeCount + 1);
    expect(component.selectedTicket()!.status).toBe('answered');
  });
});
