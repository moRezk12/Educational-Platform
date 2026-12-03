import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseService, DashboardService, SubscriptionService } from '../../../../core/services';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card.component';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-admin-overview',
  imports: [RouterLink, TranslatePipe, LocalizePipe, StatCardComponent],
  templateUrl: './admin-overview.component.html',
  styleUrl: './admin-overview.component.css',
})
export class AdminOverviewComponent {
  private readonly dashboardService = inject(DashboardService);
  private readonly courseService = inject(CourseService);
  private readonly subscriptionService = inject(SubscriptionService);

  readonly stats = this.dashboardService.adminStats;
  readonly recentTransactions = computed(() => this.subscriptionService.transactions().slice(0, 4));
  readonly topCourses = computed(() =>
    [...this.courseService.courses()].sort((a, b) => b.enrolledCount - a.enrolledCount).slice(0, 4),
  );

  readonly targetPercent = computed(() => {
    const s = this.stats();
    return Math.min(100, Math.round((s.monthlyRevenueEgp / s.monthlyTargetEgp) * 100));
  });

  revenueBarHeight(revenue: number): number {
    return Math.min(100, Math.round((revenue / 220000) * 100));
  }

  studentBarHeight(count: number): number {
    return Math.min(100, Math.round((count / 550) * 100));
  }
}
