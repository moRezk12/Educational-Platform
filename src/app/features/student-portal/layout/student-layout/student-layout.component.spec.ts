import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { StudentLayoutComponent } from './student-layout.component';

describe('StudentLayoutComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentLayoutComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create student portal layout', () => {
    const fixture = TestBed.createComponent(StudentLayoutComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('aside')).toBeTruthy();
  });
});
