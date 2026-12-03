import { LocalizedText } from '../i18n/translations.types';

export type BillingCycle = 'monthly' | 'term' | 'annual';
export type SubscriptionStatus =
  | 'pending_review'
  | 'active'
  | 'rejected'
  | 'expired'
  | 'cancelled';

export interface SubscriptionPlan {
  id: string;
  cycle: BillingCycle;
  name: LocalizedText;
  description: LocalizedText;
  priceEgp: number;
  originalPriceEgp?: number;
  durationDays: number;
  isPopular: boolean;
  features: LocalizedText[];
}

export interface StudentSubscription {
  id: string;
  studentId: string;
  planId: string;
  planName: LocalizedText;
  cycle: BillingCycle;
  pricePaidEgp: number;
  status: SubscriptionStatus;
  startDate: string;
  endDate: string;
  autoRenew: boolean;
  reviewNote?: string;
}

export interface PaymentTransaction {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  planId?: string;
  courseId?: string;
  planName: LocalizedText;
  amountEgp: number;
  paymentMethod: 'Vodafone Cash' | 'Fawry' | 'Visa / Mastercard' | 'InstaPay';
  senderPhone?: string;
  transferReference?: string;
  receiptImageUrl?: string;
  receiptFileName?: string;
  status: 'pending_review' | 'approved' | 'rejected';
  createdAt: string;
  reviewedAt?: string;
  reviewNote?: string;
  invoiceCode: string;
}

export interface SubscribeRequest {
  planId?: string;
  courseId?: string;
  paymentMethod: PaymentTransaction['paymentMethod'];
  cardHolderName: string;
  senderPhone: string;
  transferReference?: string;
  receiptImageUrl: string;
  receiptFileName: string;
}
