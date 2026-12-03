import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { STORAGE_KEYS } from '../config/app.config.constants';
import { MOCK_SUPPORT_TICKETS } from '../data/mock-data';
import {
  ApiResponse,
  CreateSupportTicketRequest,
  SupportMessage,
  SupportTicket,
  SupportTicketStatus,
} from '../models';
import { AuthService } from './auth.service';

/**
 * Backend-ready Student-Teacher Technical Support & Helpdesk Service.
 */
@Injectable({
  providedIn: 'root',
})
export class SupportService {
  private readonly authService = inject(AuthService);
  private readonly ticketsSignal = signal<SupportTicket[]>(this.restoreTickets());

  readonly tickets = this.ticketsSignal.asReadonly();

  readonly openTicketsCount = computed(
    () => this.ticketsSignal().filter((t) => t.status === 'open').length,
  );

  readonly myTickets = computed(() => {
    const user = this.authService.currentUser();
    if (!user) return [];
    return this.ticketsSignal().filter(
      (t) => t.studentId === user.id || (user.id === 'student-1' && t.studentId === 'student-1'),
    );
  });

  createTicket(payload: CreateSupportTicketRequest): Observable<ApiResponse<SupportTicket>> {
    // TODO: Replace with `this.http.post<ApiResponse<SupportTicket>>(API_ENDPOINTS.SUPPORT.TICKETS, payload)`
    const user = this.authService.currentUser();
    const nowIso = new Date().toISOString();
    const ticketId = `tkt-${Date.now()}`;

    const initialMessage: SupportMessage = {
      id: `msg-${Date.now()}`,
      ticketId,
      senderId: user?.id ?? 'student-1',
      senderName: user?.fullName ?? 'طالب بالمنصة',
      senderRole: user?.role ?? 'student',
      text: payload.message.trim(),
      createdAt: nowIso,
    };

    const created: SupportTicket = {
      id: ticketId,
      studentId: user?.id ?? 'student-1',
      studentName: user?.fullName ?? 'طالب بالمنصة',
      studentEmail: user?.email ?? 'student@academy.edu',
      subject: payload.subject.trim(),
      category: payload.category,
      status: 'open',
      createdAt: nowIso,
      updatedAt: nowIso,
      messages: [initialMessage],
    };

    const next = [created, ...this.ticketsSignal()];
    this.ticketsSignal.set(next);
    this.saveTickets(next);

    return of({
      success: true,
      data: created,
      timestamp: nowIso,
    });
  }

  replyToTicket(ticketId: string, text: string): Observable<ApiResponse<SupportMessage>> {
    // TODO: Replace with `this.http.post<ApiResponse<SupportMessage>>(API_ENDPOINTS.SUPPORT.REPLY(ticketId), { text })`
    const user = this.authService.currentUser();
    const senderRole = user?.role ?? 'student';
    const nowIso = new Date().toISOString();

    const message: SupportMessage = {
      id: `msg-${Date.now()}`,
      ticketId,
      senderId: user?.id ?? 'user-1',
      senderName:
        user?.fullName ?? (senderRole === 'teacher' ? 'أ. أحمد المنصور' : 'طالب بالمنصة'),
      senderRole,
      text: text.trim(),
      createdAt: nowIso,
    };

    const nextStatus: SupportTicketStatus = senderRole === 'teacher' ? 'answered' : 'open';

    const next = this.ticketsSignal().map((t) =>
      t.id === ticketId
        ? {
            ...t,
            status: nextStatus,
            updatedAt: nowIso,
            messages: [...t.messages, message],
          }
        : t,
    );

    this.ticketsSignal.set(next);
    this.saveTickets(next);

    return of({
      success: true,
      data: message,
      timestamp: nowIso,
    });
  }

  updateStatus(ticketId: string, status: SupportTicketStatus): void {
    const next = this.ticketsSignal().map((t) =>
      t.id === ticketId ? { ...t, status, updatedAt: new Date().toISOString() } : t,
    );
    this.ticketsSignal.set(next);
    this.saveTickets(next);
  }

  private restoreTickets(): SupportTicket[] {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEYS.SUPPORT_TICKETS);
      if (raw) {
        const parsed = JSON.parse(raw) as SupportTicket[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return MOCK_SUPPORT_TICKETS;
  }

  private saveTickets(list: SupportTicket[]): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEYS.SUPPORT_TICKETS, JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }
  }
}
