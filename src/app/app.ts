import { AfterViewInit, Component, DestroyRef, inject } from '@angular/core';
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
  '.match',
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
  `,
})
export class App implements AfterViewInit {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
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
