import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  imports: [],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.css',
})
export class StatCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly subtitle = input<string>('');
  readonly trend = input<string>('');
  readonly accent = input<'indigo' | 'emerald' | 'amber' | 'rose' | 'sky'>('indigo');

  get badgeClasses(): string {
    const map: Record<string, string> = {
      indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300',
      emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300',
      amber: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300',
      rose: 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300',
      sky: 'bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300',
    };
    return map[this.accent()] ?? map['indigo'];
  }
}
