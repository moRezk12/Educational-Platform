import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-about-teacher',
  imports: [RouterLink, TranslatePipe, LocalizePipe],
  templateUrl: './about-teacher.component.html',
  styleUrl: './about-teacher.component.css',
})
export class AboutTeacherComponent {
  private readonly authService = inject(AuthService);
  readonly teacher = this.authService.teacherProfile;

  readonly liveSchedule = [
    {
      day: { ar: 'الأحد', en: 'Sunday' },
      time: '6:00 PM',
      topic: { ar: 'الصف الأول الثانوي — حل تمارين الحركة', en: 'Grade 10 — Motion Problem Solving' },
    },
    {
      day: { ar: 'الثلاثاء', en: 'Tuesday' },
      time: '7:30 PM',
      topic: { ar: 'الصف الثاني الثانوي — مراجعة الموجات', en: 'Grade 11 — Waves & Optics Review' },
    },
    {
      day: { ar: 'الجمعة', en: 'Friday' },
      time: '7:00 PM',
      topic: { ar: 'الصف الثالث الثانوي — معسكر حل شامل', en: 'Grade 12 — Full Exam Problem Drill' },
    },
  ];
}
