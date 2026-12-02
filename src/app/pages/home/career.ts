import { Component, inject } from '@angular/core';
import { LangService } from '../../lang.service';
import { EDUCATION, EXPERIENCES, UI } from '../../data/content';

@Component({
  selector: 'app-career',
  templateUrl: './career.html',
  styleUrl: './career.css',
})
export class Career {
  readonly i18n = inject(LangService);
  readonly ui = UI;
  readonly education = EDUCATION;
  readonly experiences = EXPERIENCES;
}
