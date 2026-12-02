import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  template: `
    <a class="skip-link" href="#main">Aller au contenu</a>
    <app-navbar />
    <router-outlet />
  `,
})
export class App {}
