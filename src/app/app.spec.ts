import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Portfolio', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('renders the main sections and navigation targets', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('h1')?.textContent).toContain('Building systems');
    for (const id of ['about', 'focus', 'experience', 'contact']) {
      expect(root.querySelector('#' + id)).toBeTruthy();
    }
    expect(root.querySelectorAll('.focus-card').length).toBe(3);
    expect(root.querySelectorAll('.timeline-row').length).toBe(4);
    expect(root.querySelector('header a[aria-label="Chat on WhatsApp"]')?.getAttribute('href')).toContain('iftikharyarkhan');
    expect(root.querySelector('.metrics')?.textContent).toContain('04');
  });

  it('opens and closes the mobile navigation', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const toggle = root.querySelector<HTMLButtonElement>('.menu-toggle')!;
    toggle.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(root.querySelector('#mobile-navigation')).toBeTruthy();
    root.querySelector<HTMLAnchorElement>('#mobile-navigation a')!.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
  it('pauses and resumes decorative animations', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const toggle = root.querySelector<HTMLButtonElement>('.motion-toggle')!;
    toggle.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-label')).toBe('Play animations');
    expect(root.querySelector('.site')?.classList.contains('motion-paused')).toBeTrue();
    toggle.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-label')).toBe('Pause animations');
  });
});
