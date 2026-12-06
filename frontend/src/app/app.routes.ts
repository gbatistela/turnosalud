import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { QuienesSomos } from './pages/quienes-somos/quienes-somos';
import { NoEncontrado } from './pages/no-encontrado/no-encontrado';
import { ListaProfesionales } from './pages/lista-profesionales/lista-profesionales';
import { ListaEspecialidades } from './pages/lista-especialidades/lista-especialidades';
import { Login } from './pages/login/login';
import { PanelAdmin } from './pages/panel-admin/panel-admin';
import { PanelPaciente } from './pages/panel-paciente/panel-paciente';
import { Registro } from './pages/registro/registro';
import { ReservarTurno } from './pages/reservar-turno/reservar-turno';
import { sesionGuard } from './guards/sesion';
import { adminGuard } from './guards/admin';
import { AdminResumen } from './pages/admin-resumen/admin-resumen';
import { AdminTurnos } from './pages/admin-turnos/admin-turnos';
import { AdminUsuarios } from './pages/admin-usuarios/admin-usuarios';



export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    { path: 'inicio', component: Inicio },
    { path: 'quienes-somos', component: QuienesSomos },
    {path:'profesionales', component: ListaProfesionales},
    {path: 'especialidades', component: ListaEspecialidades},
    {path: 'login', component: Login},
    { path: 'registro', component: Registro },
    { path: 'paciente', component: PanelPaciente, canActivate: [sesionGuard] },
    { path: 'reservar-turno', component: ReservarTurno, canActivate: [sesionGuard] },
    {
        path: 'admin',
        component: PanelAdmin,
        canActivate: [sesionGuard, adminGuard],
        children: [
            { path: '', redirectTo: 'resumen', pathMatch: 'full' },
            { path: 'resumen', component: AdminResumen },
            { path: 'turnos', component: AdminTurnos },
            { path: 'usuarios', component: AdminUsuarios },
        ],
    },
    { path: '**', component: NoEncontrado },
];