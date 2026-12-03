import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SupportCategory } from '../../../../core/models';
import { SupportService } from '../../../../core/services';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-student-support',
  imports: [FormsModule, TranslatePipe],
  templateUrl: './student-support.component.html',
  styleUrl: './student-support.component.css',
})
export class StudentSupportComponent {
  readonly supportService = inject(SupportService);
  readonly tickets = this.supportService.myTickets;

  readonly selectedTicketId = signal<string | null>(this.tickets()[0]?.id ?? null);
  readonly selectedTicket = computed(() => {
    const id = this.selectedTicketId();
    return this.tickets().find((t) => t.id === id) ?? this.tickets()[0] ?? null;
  });

  readonly showNewForm = signal(false);
  readonly subject = signal('');
  readonly category = signal<SupportCategory>('technical');
  readonly message = signal('');
  readonly replyText = signal('');
  readonly createdBanner = signal(false);

  toggleNewForm(): void {
    this.showNewForm.update((v) => !v);
  }

  selectTicket(id: string): void {
    this.selectedTicketId.set(id);
  }

  createTicket(): void {
    if (!this.subject().trim() || !this.message().trim()) return;
    this.supportService
      .createTicket({
        subject: this.subject(),
        category: this.category(),
        message: this.message(),
      })
      .subscribe((res) => {
        this.subject.set('');
        this.message.set('');
        this.showNewForm.set(false);
        this.selectedTicketId.set(res.data.id);
        this.createdBanner.set(true);
        setTimeout(() => this.createdBanner.set(false), 3000);
      });
  }

  sendReply(): void {
    const ticket = this.selectedTicket();
    if (!ticket || !this.replyText().trim()) return;
    this.supportService.replyToTicket(ticket.id, this.replyText()).subscribe(() => {
      this.replyText.set('');
    });
  }
}
