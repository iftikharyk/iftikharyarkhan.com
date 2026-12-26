import { DOCUMENT } from '@angular/common';
import { afterNextRender, Component, DestroyRef, ElementRef, HostListener, inject, NgZone, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
})
export class App {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly zone = inject(NgZone);

  readonly menuOpen = signal(false);
  readonly motionPaused = signal(false);
  readonly copyStatus = signal('Copy email');
  private copyTimer?: ReturnType<typeof setTimeout>;

  readonly focusAreas = [
    {
      number: '01', title: 'Distributed systems', art: 'systems',
      description: 'Resilient services, coordinated workloads, and scalable architecture for demanding production environments.',
      tags: ['Microservices', 'Node.js', 'TypeScript']
    },
    {
      number: '02', title: 'Data engineering', art: 'data',
      description: 'Database design, query performance, and reliable data processing across relational and document stores.',
      tags: ['PostgreSQL', 'Oracle', 'MongoDB']
    },
    {
      number: '03', title: 'Real-time workflows', art: 'realtime',
      description: 'Event-driven workflows, background processing, and responsive services built for live interactions.',
      tags: ['WebSockets', 'RabbitMQ', 'Redis']
    }
  ];

  readonly experience = [
    {
      period: 'Sep 2024 – Present', company: 'Systems Limited',
      role: 'Project Lead / Full Stack Developer',
      description: "Leading frontend and backend teams for 1Link, Pakistan’s largest payment switch infrastructure.",
      current: true
    },
    {
      period: 'Jan 2019 – Aug 2024', company: 'Sixlogs Technologies',
      role: 'Lead Software Engineer',
      description: 'Led full-stack web application development, microservices architecture, and cloud deployments.',
      current: false
    },
    {
      period: 'Mar 2018 – Jan 2019', company: 'Expertek Cyber Solutions',
      role: 'Jr Web Developer',
      description: 'Developed and maintained responsive web interfaces using HTML, CSS, and JavaScript.',
      current: false
    },
    {
      period: 'Oct 2017 – Feb 2018', company: 'Agentcy',
      role: 'Frontend Developer',
      description: 'Developed and maintained responsive and user-friendly web interfaces using HTML, CSS, and JavaScript.',
      current: false
    }
  ];

  readonly technologies = ['Node.js', 'TypeScript', 'PostgreSQL', 'NestJS', 'MongoDB', 'Docker', 'AWS', 'Angular'];
  readonly stack = [
    { label: 'Languages & frameworks', items: 'Node.js · TypeScript · Express.js · NestJS · Angular · TypeORM · Sequelize · Tailwind' },
    { label: 'Data & storage', items: 'PostgreSQL · Oracle SQL · MySQL · Firebase · MongoDB · Redis' },
    { label: 'Infrastructure', items: 'AWS · Docker · GCP · WebSockets · RabbitMQ · DigitalOcean' },
    { label: 'Integrations', items: 'Stripe · Plaid · Twilio · Pusher · Calendly · Google Cloud' },
    { label: 'Collaboration', items: 'Jira · Basecamp · Trello · Bitbucket · GitHub' }
  ];

  constructor() {
    afterNextRender(() => {
      const win = this.document.defaultView;
      if (!win || !('IntersectionObserver' in win) || win.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.zone.runOutsideAngular(() => {
        const root = this.host.nativeElement;
        const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
        const observer = new win.IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          }
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
        for (const element of elements) {
          if (element.getBoundingClientRect().top < win.innerHeight * 0.94) element.classList.add('is-visible');
          else observer.observe(element);
        }
        root.classList.add('motion-enabled');
        this.destroyRef.onDestroy(() => observer.disconnect());
      });
    });
    this.destroyRef.onDestroy(() => { if (this.copyTimer) clearTimeout(this.copyTimer); });
  }

  closeMenu() { this.menuOpen.set(false); }

  @HostListener('document:keydown.escape')
  onEscape() { this.closeMenu(); }

  async copyEmail() {
    const email = 'contact@iftikharyarkhan.com';
    try {
      const clipboard = this.document.defaultView?.navigator.clipboard;
      if (!clipboard) throw new Error('Clipboard unavailable');
      await clipboard.writeText(email);
      this.copyStatus.set('Copied');
    } catch {
      this.copyStatus.set('Copy unavailable');
    }
    if (this.copyTimer) clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.copyStatus.set('Copy email'), 2500);
  }
}
