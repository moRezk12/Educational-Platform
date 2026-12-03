import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccountStatus } from '../../../../core/models';
import { DashboardService } from '../../../../core/services';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-admin-students',
  imports: [FormsModule, TranslatePipe, LocalizePipe],
  templateUrl: './admin-students.component.html',
  styleUrl: './admin-students.component.css',
})
export class AdminStudentsComponent {
  private readonly dashboardService = inject(DashboardService);

  readonly search = signal('');
  readonly statusFilter = signal<AccountStatus | 'all'>('all');

  readonly filteredStudents = computed(() => {
    const q = this.search().trim().toLowerCase();
    const status = this.statusFilter();
    return this.dashboardService.students().filter((s) => {
      const matchesStatus = status === 'all' || s.status === status;
      const matchesQuery =
        !q || s.fullName.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  });

  toggleStatus(studentId: string): void {
    this.dashboardService.toggleStudentStatus(studentId);
  }
}
