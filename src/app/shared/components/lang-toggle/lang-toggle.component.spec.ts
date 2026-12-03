import { TestBed } from '@angular/core/testing';
import { LangToggleComponent } from './lang-toggle.component';

describe('LangToggleComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LangToggleComponent],
    }).compileComponents();
  });

  it('should switch language between ar and en', () => {
    const fixture = TestBed.createComponent(LangToggleComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const before = component.translation.lang();
    const btn = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    btn.click();
    fixture.detectChanges();

    expect(component.translation.lang()).not.toBe(before);
  });
});
