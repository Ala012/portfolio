import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { LangService } from '../../lang.service';
import { CASE_STUDIES, UI } from '../../data/content';
import { goToSection } from '../../scroll';

@Component({
  selector: 'app-project',
  imports: [RouterLink],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class ProjectPage {
  readonly i18n = inject(LangService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly ui = UI.project;

  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug'))));
  readonly study = computed(() => CASE_STUDIES.find((c) => c.slug === this.slug()) ?? null);
  readonly next = computed(() => {
    const i = CASE_STUDIES.findIndex((c) => c.slug === this.slug());
    return CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
  });

  /** Index of the screenshot shown in the lightbox, or null when closed. */
  readonly zoom = signal<number | null>(null);

  constructor() {
    // Unknown slug: back to the project list
    queueMicrotask(() => {
      if (!this.study()) this.router.navigateByUrl('/');
    });
  }

  back(e: Event): void {
    e.preventDefault();
    goToSection(this.router, 'projets');
  }

  open(i: number): void {
    this.zoom.set(i);
  }

  close(): void {
    this.zoom.set(null);
  }

  step(d: number): void {
    const s = this.study();
    const z = this.zoom();
    if (!s || z === null) return;
    this.zoom.set((z + d + s.shots.length) % s.shots.length);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (this.zoom() === null) return;
    if (e.key === 'Escape') this.close();
    if (e.key === 'ArrowRight') this.step(1);
    if (e.key === 'ArrowLeft') this.step(-1);
  }
}
