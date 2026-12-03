import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SupportTicketStatus } from '../../../../core/models';
import { SupportService } from '../../../../core/services';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-admin-support',
  imports: [FormsModule, TranslatePipe],
  templateUrl: './admin-support.component.html',
  styleUrl: './admin-support.component.css',
})
export class AdminSupportComponent {
  readonly supportService = inject(SupportService);

  readonly statusFilter = signal<'all' | SupportTicketStatus>('all');
  readonly selectedTicketId = signal<string | null>(this.supportService.tickets()[0]?.id ?? null);
  readonly replyText = signal('');

  readonly filteredTickets = computed(() => {
    const f = this.statusFilter();
    const list = this.supportService.tickets();
    return f === 'all' ? list : list.filter((t) => t.status === f);
  });

  readonly selectedTicket = computed(() => {
    const id = this.selectedTicketId();
    return (
      this.filteredTickets().find((t) => t.id === id) ?? this.filteredTickets()[0] ?? null
    );
  });

  selectTicket(id: string): void {
    this.selectedTicketId.set(id);
  }

  sendTeacherReply(): void {
    const ticket = this.selectedTicket();
    if (!ticket || !this.replyText().trim()) return;
    this.supportService.replyToTicket(ticket.id, this.replyText()).subscribe(() => {
      this.replyText.set('');
    });
  }

  closeTicket(ticketId: string): void {
    this.supportService.updateStatus(ticketId, 'closed');
  }
}
