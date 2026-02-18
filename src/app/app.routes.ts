import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ResearcherComponent } from './researcher/researcher.component';
import { AboutComponent } from './about/about.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'home', component: HomeComponent },
    { path: 'researcher', component: ResearcherComponent },
    { path: 'about', component: AboutComponent}
];
