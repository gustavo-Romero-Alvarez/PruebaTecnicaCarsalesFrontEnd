import { Routes } from '@angular/router';
import { EpisodesPage } from './pages/episodes/episodes';
import { CharactersComponent } from './pages/characters/characters';
import { LocationsComponent } from './pages/locations/locations';

export const routes: Routes = [
  { path: '', redirectTo: 'episodes', pathMatch: 'full' },
  { path: 'episodes', component: EpisodesPage },
  { path: 'characters', component: CharactersComponent },
  { path: 'locations', component: LocationsComponent },
];
