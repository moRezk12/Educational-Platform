import { TestBed } from '@angular/core/testing';
import { AdminSubscriptionsComponent } from './admin-subscriptions.component';

describe('AdminSubscriptionsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminSubscriptionsComponent],
    }).compileComponents();
  });

  it('should approve pending payment transactions and grant access', () => {
    const fixture = TestBed.createComponent(AdminSubscriptionsComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const pending = component
      .subscriptionService
      .transactions()
      .find((t) => t.status === 'pending_review');
    expect(pending).toBeTruthy();

    component.approve(pending!.id);
    const updated = component
      .subscriptionService
      .transactions()
      .find((t) => t.id === pending!.id);
    expect(updated?.status).toBe('approved');
  });
});
