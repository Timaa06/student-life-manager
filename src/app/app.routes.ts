import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Chambre } from './components/chambre/chambre';
import { Depenses } from './components/depenses/depenses';
import { Courses } from './components/courses/courses';
import { GardeRobe } from './components/garde-robe/garde-robe';
import { Menage } from './components/menage/menage';
import { RefrigerateurComponent } from './components/refrigerateur/refrigerateur';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'chambre', component: Chambre },
  { path: 'depenses', component: Depenses },
  { path: 'courses', component: Courses },
  { path: 'garde-robe', component: GardeRobe },
  { path: 'menage', component: Menage },
  { path: 'refrigerateur', component: RefrigerateurComponent },
  { path: '**', component: NotFound }
];