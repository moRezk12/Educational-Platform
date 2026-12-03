import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AboutTeacherComponent } from './about-teacher.component';

describe('AboutTeacherComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutTeacherComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should display teacher name and schedule', () => {
    const fixture = TestBed.createComponent(AboutTeacherComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('أ. أحمد المنصور');
  });
});
