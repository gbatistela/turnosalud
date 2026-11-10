import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { QuienesSomos } from './pages/quienes-somos/quienes-somos';
import { NoEncontrado } from './pages/no-encontrado/no-encontrado';

export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    { path: 'inicio', component: Inicio },
    { path: 'quienes-somos', component: QuienesSomos },
    { path: '**', component: NoEncontrado },
];
