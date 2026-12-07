import { AfterViewInit, Component, DestroyRef, HostListener, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Navbar } from './components/navbar/navbar';

/** Elements that fade up into view while scrolling. */
const REVEAL_SELECTOR = [
  '.section-head',
  '.step',
  '.job',
  '.group-title',
  '.case',
  '.op',
  '.repo',
  '.spec',
  '.skill-card',
  '.extra',
  '.contact-inner > *',
  '.metrics > div',
  '.details > *',
  '.gallery > li',
].join(',');

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  template: `
    <a class="skip-link" href="#main">Aller au contenu</a>
    <app-navbar />
    <router-outlet />
    <button
      type="button"
      class="to-top"
      [class.is-visible]="showTop()"
      aria-label="Retour en haut"
      (click)="toTop()">
      <svg class="to-top-ring" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="19" class="to-top-track" />
        <circle cx="22" cy="22" r="19" class="to-top-bar" [style.stroke-dashoffset]="119.38 * (1 - scrolled())" />
      </svg>
      <svg class="to-top-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  `,
})
export class App implements AfterViewInit {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private observer?: IntersectionObserver;
  private frame = 0;
  readonly showTop = signal(false);
  /** Share of the page already scrolled, 0 to 1. */
  readonly scrolled = signal(0);

  @HostListener('window:scroll')
  onScroll(): void {
    this.showTop.set(window.scrollY > 700);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.scrolled.set(max > 0 ? Math.min(1, window.scrollY / max) : 0);
  }

  toTop(): void {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  }

  /** Soft light following the pointer inside cards (CSS reads --mx / --my). */
  @HostListener('document:pointermove', ['$event'])
  onPointer(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    const target = e.target as HTMLElement | null;
    const card = target?.closest?.<HTMLElement>('.spot');
    if (!card) return;
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  }

  ngAfterViewInit(): void {
    this.onScroll();
    // cards that get the pointer light
    document.querySelectorAll('.repo, .op, .job, .skill-card, .spec, .certs li').forEach((el) => el.classList.add('spot'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            this.observer?.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    this.scan();
    this.router.events
      .pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => setTimeout(() => this.scan(), 30));
    this.destroyRef.onDestroy(() => this.observer?.disconnect());
  }

  /** Mark new elements and observe them; siblings get a small stagger. */
  private scan(): void {
    document.querySelectorAll('.repo, .op, .job, .skill-card, .spec, .certs li').forEach((el) => el.classList.add('spot'));
    const els = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);
    els.forEach((el) => {
      if (el.classList.contains('reveal')) return;
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const index = Math.max(0, siblings.indexOf(el));
      el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 70}ms`);
      el.classList.add('reveal');
      this.observer?.observe(el);
    });
  }
}
