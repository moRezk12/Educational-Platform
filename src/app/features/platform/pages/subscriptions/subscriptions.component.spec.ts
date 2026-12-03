import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SubscriptionsComponent } from './subscriptions.component';

describe('SubscriptionsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriptionsComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render 3 subscription plans', () => {
    const fixture = TestBed.createComponent(SubscriptionsComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component.plans().length).toBe(3);
  });
});
