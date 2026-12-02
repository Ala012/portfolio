import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../lang.service';
import { EDUCATION, EXPERIENCES, UI } from '../../data/content';

@Component({
  selector: 'app-career',
  imports: [RouterLink],
  templateUrl: './career.html',
  styleUrl: './career.css',
})
export class Career {
  readonly i18n = inject(LangService);
  readonly ui = UI;
  readonly education = EDUCATION;
  readonly experiences = EXPERIENCES;
}
