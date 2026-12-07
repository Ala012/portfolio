import { AfterViewInit, Component, DestroyRef, HostListener, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Navbar } from './components/navbar/navbar';

/** Elements that fade up into view while scrolling. */
const REVEAL_SELECTOR = ['.case'].join(',');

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
      <svg class="to-top-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  `,
})
export class App implements AfterViewInit {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private observer?: IntersectionObserver;
  readonly showTop = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.showTop.set(window.scrollY > 700);
  }

  toTop(): void {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  }

  ngAfterViewInit(): void {
    this.onScroll();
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
