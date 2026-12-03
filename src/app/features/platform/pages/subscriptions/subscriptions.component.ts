import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PaymentTransaction, SubscriptionPlan } from '../../../../core/models';
import { AuthService, SubscriptionService } from '../../../../core/services';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-subscriptions',
  imports: [FormsModule, TranslatePipe, LocalizePipe],
  templateUrl: './subscriptions.component.html',
  styleUrl: './subscriptions.component.css',
})
export class SubscriptionsComponent {
  readonly subscriptionService = inject(SubscriptionService);
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly plans = this.subscriptionService.plans;
  readonly activeSubscription = this.subscriptionService.currentStudentSubscription;

  readonly selectedPlan = signal<SubscriptionPlan | null>(null);
  readonly paymentMethod = signal<PaymentTransaction['paymentMethod']>('Vodafone Cash');
  readonly cardHolderName = signal('');
  readonly senderPhone = signal('');
  readonly transferReference = signal('');
  readonly receiptImageUrl = signal('');
  readonly receiptFileName = signal('');
  readonly receiptError = signal(false);
  readonly subscribeMessage = signal<'success' | 'login_required' | null>(null);

  openCheckout(plan: SubscriptionPlan): void {
    if (!this.authService.isAuthenticated()) {
      this.subscribeMessage.set('login_required');
      void this.router.navigate(['/auth/login'], {
        queryParams: { returnUrl: '/subscriptions' },
      });
      return;
    }
    this.cardHolderName.set(this.authService.currentUser()?.fullName ?? '');
    this.senderPhone.set(this.authService.currentUser()?.phone ?? '');
    this.transferReference.set('');
    this.receiptImageUrl.set('');
    this.receiptFileName.set('');
    this.receiptError.set(false);
    this.selectedPlan.set(plan);
    this.subscribeMessage.set(null);
  }

  closeCheckout(): void {
    this.selectedPlan.set(null);
  }

  onReceiptFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.receiptFileName.set(file.name);
    this.receiptError.set(false);

    if (typeof FileReader !== 'undefined') {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          this.receiptImageUrl.set(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  }

  confirmSubscription(): void {
    const plan = this.selectedPlan();
    if (!plan) return;
    if (!this.receiptImageUrl()) {
      this.receiptError.set(true);
      return;
    }

    this.subscriptionService
      .subscribe({
        planId: plan.id,
        paymentMethod: this.paymentMethod(),
        cardHolderName: this.cardHolderName(),
        senderPhone: this.senderPhone(),
        transferReference: this.transferReference(),
        receiptImageUrl: this.receiptImageUrl(),
        receiptFileName: this.receiptFileName() || 'receipt.png',
      })
      .subscribe(() => {
        this.selectedPlan.set(null);
        this.subscribeMessage.set('success');
      });
  }
}
