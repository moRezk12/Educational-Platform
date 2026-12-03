import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services';
import { LangToggleComponent } from '../../../../shared/components/lang-toggle/lang-toggle.component';
import { ThemeToggleComponent } from '../../../../shared/components/theme-toggle/theme-toggle.component';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink, TranslatePipe, ThemeToggleComponent, LangToggleComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly email = signal('');
  readonly password = signal('');
  readonly error = signal(false);

  readonly returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
  readonly enrollFlag = this.route.snapshot.queryParamMap.get('enroll');

  submitLogin(): void {
    if (!this.email().trim() || !this.password().trim()) {
      this.error.set(true);
      return;
    }

    this.error.set(false);
    this.authService
      .login({ email: this.email(), password: this.password() })
      .subscribe((res) => {
        this.navigateAfterAuth(res.data.user.role);
      });
  }

  loginDemoStudent(): void {
    this.authService.loginAsDemoStudent();
    this.navigateAfterAuth('student');
  }

  loginDemoTeacher(): void {
    this.authService.loginAsDemoTeacher();
    this.navigateAfterAuth('teacher');
  }

  private navigateAfterAuth(role: 'student' | 'teacher'): void {
    if (role === 'teacher') {
      void this.router.navigate(['/admin']);
      return;
    }
    if (this.returnUrl) {
      void this.router.navigate([this.returnUrl], {
        queryParams: this.enrollFlag ? { enroll: this.enrollFlag } : undefined,
      });
      return;
    }
    void this.router.navigate(['/student']);
  }
}
