import { TestBed } from '@angular/core/testing';
import { ThemeToggleComponent } from './theme-toggle.component';

describe('ThemeToggleComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThemeToggleComponent],
    }).compileComponents();
  });

  it('should create and toggle theme on click', () => {
    const fixture = TestBed.createComponent(ThemeToggleComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const initial = component.themeService.isDark();
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(component.themeService.isDark()).toBe(!initial);
  });
});
