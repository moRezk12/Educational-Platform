import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CoursesComponent } from './courses.component';

describe('CoursesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoursesComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should filter courses by grade', () => {
    const fixture = TestBed.createComponent(CoursesComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const allCount = component.filteredCourses().length;
    component.setGrade('grade-10');
    fixture.detectChanges();

    expect(component.filteredCourses().length).toBeLessThan(allCount);
    expect(component.filteredCourses().every((c) => c.gradeCode === 'grade-10')).toBe(true);
  });
});
