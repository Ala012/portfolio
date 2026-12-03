import { Component, inject, signal } from '@angular/core';
import { LangService } from '../../lang.service';
import { CERTIFICATES, LANGUAGES, PROFILE, SKILLS, SOFT_SKILLS, SPECIALTIES, UI } from '../../data/content';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly i18n = inject(LangService);
  readonly ui = UI;
  readonly skills = SKILLS;
  readonly specialties = SPECIALTIES;
  readonly soft = SOFT_SKILLS;
  readonly certificates = CERTIFICATES;
  readonly languages = LANGUAGES;
  readonly profile = PROFILE;
  readonly copied = signal(false);
  readonly year = new Date().getFullYear();

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2200);
    } catch {
      window.location.href = 'mailto:' + this.profile.email;
    }
  }
}
