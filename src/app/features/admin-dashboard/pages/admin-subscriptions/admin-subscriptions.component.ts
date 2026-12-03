import { Component, computed, inject, signal } from '@angular/core';
import { PaymentTransaction } from '../../../../core/models';
import { SubscriptionService } from '../../../../core/services';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-admin-subscriptions',
  imports: [TranslatePipe, LocalizePipe],
  templateUrl: './admin-subscriptions.component.html',
  styleUrl: './admin-subscriptions.component.css',
})
export class AdminSubscriptionsComponent {
  readonly subscriptionService = inject(SubscriptionService);

  readonly plans = this.subscriptionService.plans;
  readonly statusFilter = signal<'all' | PaymentTransaction['status']>('all');
  readonly inspectingTransaction = signal<PaymentTransaction | null>(null);

  readonly filteredTransactions = computed(() => {
    const f = this.statusFilter();
    const list = this.subscriptionService.transactions();
    return f === 'all' ? list : list.filter((t) => t.status === f);
  });

  inspectReceipt(trx: PaymentTransaction): void {
    this.inspectingTransaction.set(trx);
  }

  closeReceipt(): void {
    this.inspectingTransaction.set(null);
  }

  approve(trxId: string): void {
    this.subscriptionService.approveTransaction(trxId);
    this.inspectingTransaction.set(null);
  }

  reject(trxId: string): void {
    this.subscriptionService.rejectTransaction(trxId);
    this.inspectingTransaction.set(null);
  }
}
