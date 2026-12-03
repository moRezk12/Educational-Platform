import { UserRole } from './user.model';

export type SupportCategory = 'technical' | 'curriculum' | 'billing';
export type SupportTicketStatus = 'open' | 'answered' | 'closed';

export interface SupportMessage {
  id: string;
  ticketId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  subject: string;
  category: SupportCategory;
  status: SupportTicketStatus;
  createdAt: string;
  updatedAt: string;
  messages: SupportMessage[];
}

export interface CreateSupportTicketRequest {
  subject: string;
  category: SupportCategory;
  message: string;
}
