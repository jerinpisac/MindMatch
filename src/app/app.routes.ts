import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { EasyComponent } from './components/easy/easy.component';
import { MediumComponent } from './components/medium/medium.component';
import { HardComponent } from './components/hard/hard.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'easy', component: EasyComponent},
    {path: 'medium', component: MediumComponent},
    {path: 'hard', component: HardComponent}
];
