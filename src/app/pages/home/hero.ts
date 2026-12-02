import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LangService } from '../../lang.service';
import { PROFILE, UI } from '../../data/content';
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
  readonly roleIndex = signal(0);
  readonly tiltTransform = signal('');
  private timer?: ReturnType<typeof setInterval>;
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

  ngOnDestroy(): void {
    clearInterval(this.timer);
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
