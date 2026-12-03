import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GradeCode } from '../../../../core/models';
import { AuthService, SubscriptionService } from '../../../../core/services';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-student-profile',
  imports: [FormsModule, RouterLink, TranslatePipe, LocalizePipe],
  templateUrl: './student-profile.component.html',
  styleUrl: './student-profile.component.css',
})
export class StudentProfileComponent {
  readonly authService = inject(AuthService);
  readonly subscriptionService = inject(SubscriptionService);

  private readonly initial = this.authService.studentProfile();

  readonly fullName = signal(initialName(this.initial?.fullName));
  readonly phone = signal(this.initial?.phone ?? '');
  readonly parentPhone = signal(this.initial?.parentPhone ?? '');
  readonly city = signal(this.initial?.city ?? '');
  readonly schoolName = signal(this.initial?.schoolName ?? '');
  readonly gradeCode = signal<GradeCode>(this.initial?.gradeCode ?? 'grade-12');
  readonly bio = signal(this.initial?.bio ?? '');
  readonly saved = signal(false);

  saveProfile(): void {
    this.authService
      .updateStudentProfile({
        fullName: this.fullName(),
        phone: this.phone(),
        parentPhone: this.parentPhone(),
        city: this.city(),
        schoolName: this.schoolName(),
        gradeCode: this.gradeCode(),
        bio: this.bio(),
      })
      .subscribe(() => {
        this.saved.set(true);
        setTimeout(() => this.saved.set(false), 3000);
      });
  }
}

function initialName(name?: string): string {
  return name ?? '';
}
