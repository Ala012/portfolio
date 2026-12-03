import { Component } from '@angular/core';
import { Hero } from './hero';
import { Career } from './career';
import { Projects } from './projects';
import { About } from './about';

@Component({
  selector: 'app-home',
  imports: [Hero, Career, Projects, About],
  template: `
    <main id="main">
      <app-hero />
      <app-career />
      <app-projects />
      <app-about />
    </main>
  `,
})
export class HomePage {}
