import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { GradeCode } from '../../../../core/models';
import { AuthService } from '../../../../core/services';
import { LangToggleComponent } from '../../../../shared/components/lang-toggle/lang-toggle.component';
import { ThemeToggleComponent } from '../../../../shared/components/theme-toggle/theme-toggle.component';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink, TranslatePipe, ThemeToggleComponent, LangToggleComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly fullName = signal('');
  readonly email = signal('');
  readonly password = signal('');
  readonly phone = signal('');
  readonly parentPhone = signal('');
  readonly gradeCode = signal<GradeCode>('grade-12');
  readonly error = signal(false);

  readonly returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
  readonly enrollFlag = this.route.snapshot.queryParamMap.get('enroll');

  submitRegister(): void {
    if (!this.fullName().trim() || !this.email().trim() || !this.password().trim()) {
      this.error.set(true);
      return;
    }

    this.error.set(false);
    this.authService
      .register({
        fullName: this.fullName(),
        email: this.email(),
        password: this.password(),
        phone: this.phone() || '+20 100 000 0000',
        parentPhone: this.parentPhone() || '+20 100 000 0001',
        gradeCode: this.gradeCode(),
      })
      .subscribe(() => {
        if (this.returnUrl) {
          void this.router.navigate([this.returnUrl], {
            queryParams: this.enrollFlag ? { enroll: this.enrollFlag } : undefined,
          });
          return;
        }
        void this.router.navigate(['/student']);
      });
  }
}
