import { TestBed } from '@angular/core/testing';
import { AdminCoursesComponent } from './admin-courses.component';

describe('AdminCoursesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminCoursesComponent],
    }).compileComponents();
  });

  it('should create a new course and add a lesson with booklet/quiz', () => {
    const fixture = TestBed.createComponent(AdminCoursesComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const before = component.courses().length;
    component.titleAr.set('كورس تجريبي');
    component.titleEn.set('Test Course');
    component.createCourse();
    fixture.detectChanges();

    expect(component.courses().length).toBe(before + 1);

    const createdCourse = component.courses()[0];
    component.openContentManager(createdCourse.id);
    component.openAddLesson(createdCourse.modules[0].id);
    component.lessonTitleAr.set('درس جديد');
    component.lessonBookletName.set('New-Booklet.pdf');
    component.saveLesson();

    expect(component.managingCourse()!.modules[0].lessons.length).toBe(2);

    component.openDiscountModal(createdCourse);
    component.discountPercent.set(25);
    component.discountEndsAt.set('2027-02-01');
    component.applyDiscount();
    expect(component.courses()[0].discount?.discountPercent).toBe(25);
  });
});
