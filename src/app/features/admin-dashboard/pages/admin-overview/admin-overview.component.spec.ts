import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AdminOverviewComponent } from './admin-overview.component';

describe('AdminOverviewComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminOverviewComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should display 4 KPI stat cards', () => {
    const fixture = TestBed.createComponent(AdminOverviewComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('app-stat-card').length).toBe(4);
  });
});
