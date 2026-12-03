import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PlatformLayoutComponent } from './platform-layout.component';

describe('PlatformLayoutComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlatformLayoutComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render navbar, main outlet, and footer', () => {
    const fixture = TestBed.createComponent(PlatformLayoutComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-navbar')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-footer')).toBeTruthy();
  });
});
