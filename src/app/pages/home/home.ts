import { Component } from '@angular/core';
import { Hero } from './hero';
import { Career } from './career';
import { Projects } from './projects';
import { About } from './about';
import { JobMatch } from './job-match';

@Component({
  selector: 'app-home',
  imports: [Hero, Career, Projects, JobMatch, About],
  template: `
    <main id="main">
      <app-hero />
      <app-career />
      <app-projects />
      <app-job-match />
      <app-about />
    </main>
  `,
})
export class HomePage {}
