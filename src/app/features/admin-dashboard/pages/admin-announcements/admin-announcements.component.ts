import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Announcement } from '../../../../core/models';
import { DashboardService } from '../../../../core/services';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-admin-announcements',
  imports: [FormsModule, TranslatePipe, LocalizePipe],
  templateUrl: './admin-announcements.component.html',
  styleUrl: './admin-announcements.component.css',
})
export class AdminAnnouncementsComponent {
  private readonly dashboardService = inject(DashboardService);
  readonly announcements = this.dashboardService.announcements;

  readonly titleAr = signal('');
  readonly titleEn = signal('');
  readonly contentAr = signal('');
  readonly contentEn = signal('');
  readonly priority = signal<Announcement['priority']>('normal');

  publish(): void {
    if (!this.titleAr().trim() || !this.contentAr().trim()) return;
    this.dashboardService
      .createAnnouncement({
        titleAr: this.titleAr(),
        titleEn: this.titleEn() || this.titleAr(),
        contentAr: this.contentAr(),
        contentEn: this.contentEn() || this.contentAr(),
        priority: this.priority(),
      })
      .subscribe(() => {
        this.titleAr.set('');
        this.titleEn.set('');
        this.contentAr.set('');
        this.contentEn.set('');
      });
  }

  deleteAnnouncement(id: string): void {
    this.dashboardService.deleteAnnouncement(id);
  }
}
