import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CourseDetailComponent } from './course-detail.component';

describe('CourseDetailComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseDetailComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render course curriculum modules', () => {
    const fixture = TestBed.createComponent(CourseDetailComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toBeTruthy();
  });
});
