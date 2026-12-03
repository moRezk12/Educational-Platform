import { TestBed } from '@angular/core/testing';
import { AdminAnnouncementsComponent } from './admin-announcements.component';

describe('AdminAnnouncementsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAnnouncementsComponent],
    }).compileComponents();
  });

  it('should publish and delete announcements', () => {
    const fixture = TestBed.createComponent(AdminAnnouncementsComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const before = component.announcements().length;
    component.titleAr.set('إعلان هام');
    component.contentAr.set('محتوى تجريبي');
    component.publish();
    fixture.detectChanges();

    expect(component.announcements().length).toBe(before + 1);
    component.deleteAnnouncement(component.announcements()[0].id);
    expect(component.announcements().length).toBe(before);
  });
});
