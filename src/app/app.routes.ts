import { Routes } from '@angular/router';
import { ListeChiens } from './chiens/liste-chiens/liste-chiens';
import { FicheChien } from './chiens/fiche-chien/fiche-chien';

export const routes: Routes = [
  { path: '', component: ListeChiens },
  { path: 'chien/:indexgit --versio', component: FicheChien },
];
