import { TestBed } from '@angular/core/testing';
import { AdminStudentsComponent } from './admin-students.component';

describe('AdminStudentsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminStudentsComponent],
    }).compileComponents();
  });

  it('should filter and toggle student status', () => {
    const fixture = TestBed.createComponent(AdminStudentsComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const first = component.filteredStudents()[0];
    const prevStatus = first.status;
    component.toggleStatus(first.id);
    fixture.detectChanges();

    expect(component.filteredStudents()[0].status).not.toBe(prevStatus);
  });
});
