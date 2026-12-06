import { Component, HostListener, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LangService } from '../../lang.service';
import { ThemeService } from '../../theme.service';
import { PROFILE, UI } from '../../data/content';
import { goToSection } from '../../scroll';
import { JobMatch } from '../../pages/home/job-match';

@Component({
  selector: 'app-navbar',
  imports: [JobMatch],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly i18n = inject(LangService);
  readonly themes = inject(ThemeService);
  private readonly router = inject(Router);
  readonly ui = UI.nav;
  readonly profile = PROFILE;
  readonly scrolled = signal(false);
  readonly progress = signal(0);
  /** Section currently in view, highlighted in the menu. */
  readonly active = signal('');
  readonly open = signal(false);
  /** Smart Job Matching panel. */
  readonly matchOpen = signal(false);

  constructor() {
    // lock page scroll while the panel is open
    effect(() => {
      document.body.style.overflow = this.matchOpen() ? 'hidden' : '';
    });
  }

  openMatch(): void {
    this.open.set(false);
    this.matchOpen.set(true);
  }

  readonly links = [
    { id: 'parcours', label: UI.nav.journey },
    { id: 'experience', label: UI.nav.experience },
    { id: 'projets', label: UI.nav.projects },
    { id: 'competences', label: UI.nav.skills },
    { id: 'contact', label: UI.nav.contact },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? Math.min(1, window.scrollY / max) : 0);

    let current = '';
    for (const l of this.links) {
      const el = document.getElementById(l.id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.5) current = l.id;
    }
    this.active.set(current);
  }

  go(id: string, event: Event): void {
    event.preventDefault();
    this.open.set(false);
    goToSection(this.router, id);
  }

  home(event: Event): void {
    event.preventDefault();
    this.open.set(false);
    if (this.router.url === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      this.router.navigateByUrl('/');
    }
  }
}
