import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LessonPlayerComponent } from './lesson-player.component';

describe('LessonPlayerComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LessonPlayerComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should toggle playback state', () => {
    const fixture = TestBed.createComponent(LessonPlayerComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.isPlaying()).toBe(false);
    component.togglePlay();
    expect(component.isPlaying()).toBe(true);
  });
});
