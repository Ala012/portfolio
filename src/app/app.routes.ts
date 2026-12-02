import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { ProjectPage } from './pages/project/project';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'projets/:slug', component: ProjectPage },
  { path: '**', redirectTo: '' },
];
