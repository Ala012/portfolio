import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../lang.service';
import { CASE_STUDIES, OPS_PROJECTS, REPOS, UI } from '../../data/content';

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  readonly i18n = inject(LangService);
  readonly ui = UI.projects;
  readonly cases = CASE_STUDIES;
  readonly ops = OPS_PROJECTS;
  readonly repos = REPOS;

  /** Image shown enlarged (DevOps dashboards), or null. */
  readonly zoom = signal<string | null>(null);

  /** Three phone screens for the JobConnect cover. */
  readonly phoneTrio = [
    'projects/jobconnect/01_connexion.png',
    'projects/jobconnect/02_candidat_offres.png',
    'projects/jobconnect/06_candidat_candidatures.png',
  ];

  @HostListener('document:keydown.escape')
  closeZoom(): void {
    this.zoom.set(null);
  }

  year(iso: string): string {
    return new Date(iso).toLocaleDateString(this.i18n.isFr() ? 'fr-FR' : 'en-GB', {
      month: 'short',
      year: 'numeric',
    });
  }
}
