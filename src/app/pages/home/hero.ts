import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LangService } from '../../lang.service';
import { CASE_STUDIES, EXPERIENCES, OPS_PROJECTS, PROFILE, REPOS, UI } from '../../data/content';
import { goToSection } from '../../scroll';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnInit, AfterViewInit, OnDestroy {
  readonly i18n = inject(LangService);
  private readonly router = inject(Router);
  readonly ui = UI.hero;
  readonly domains = UI.domains;
  readonly profile = PROFILE;
  readonly roleIndex = signal(0);
  readonly tiltTransform = signal('');
  private readonly host = inject(ElementRef<HTMLElement>);

  /** Key figures, computed from the real content so they never go stale. */
  readonly figures = [
    { value: EXPERIENCES.length, target: 'experience', label: { fr: 'stages en entreprise', en: 'internships' } },
    { value: CASE_STUDIES.length, target: 'etudes-de-cas', label: { fr: 'études de cas détaillées', en: 'detailed case studies' } },
    { value: OPS_PROJECTS.length, target: 'devops-mlops', label: { fr: 'projets DevOps & MLOps', en: 'DevOps & MLOps projects' } },
    { value: REPOS.length, target: 'depots-github', label: { fr: 'dépôts publics sur GitHub', en: 'public GitHub repos' } },
  ];
  readonly counts = signal(this.figures.map(() => 0));
  private timer?: ReturnType<typeof setInterval>;
  private counted = false;
  private spy?: IntersectionObserver;
  private reduceMotion = false;

  ngOnInit(): void {
    this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.reduceMotion) {
      this.timer = setInterval(
        () => this.roleIndex.update((i) => (i + 1) % this.ui.roles.length),
        2800,
      );
    }
  }

  ngAfterViewInit(): void {
    const band = this.host.nativeElement.querySelector('.figures');
    if (!band) return;
    if (this.reduceMotion) {
      this.counts.set(this.figures.map((f) => f.value));
      return;
    }
    this.spy = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !this.counted) {
          this.counted = true;
          this.countUp();
          this.spy?.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    this.spy.observe(band);
  }

  /** Counts each figure up from 0 once, with an ease-out curve. */
  private countUp(): void {
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      this.counts.set(this.figures.map((f) => Math.round(f.value * eased)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
    this.spy?.disconnect();
  }

  /** Light 3D tilt of the portrait following the pointer. */
  tilt(e: PointerEvent): void {
    if (this.reduceMotion || e.pointerType !== 'mouse') return;
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    this.tiltTransform.set(`perspective(900px) rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`);
  }

  resetTilt(): void {
    this.tiltTransform.set('');
  }

  go(id: string, e: Event): void {
    e.preventDefault();
    goToSection(this.router, id);
  }
}
