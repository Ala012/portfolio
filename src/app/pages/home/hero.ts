import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LangService } from '../../lang.service';
import { PROFILE, REPOS, UI } from '../../data/content';
import { goToSection } from '../../scroll';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnInit, OnDestroy {
  readonly i18n = inject(LangService);
  private readonly router = inject(Router);
  readonly ui = UI.hero;
  readonly domains = UI.domains;
  readonly profile = PROFILE;
  readonly repos = REPOS;
  readonly roleIndex = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      this.timer = setInterval(
        () => this.roleIndex.update((i) => (i + 1) % this.ui.roles.length),
        2800,
      );
    }
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }

  go(id: string, e: Event): void {
    e.preventDefault();
    goToSection(this.router, id);
  }

  date(iso: string): string {
    return new Date(iso).toLocaleDateString(this.i18n.isFr() ? 'fr-FR' : 'en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }
}
