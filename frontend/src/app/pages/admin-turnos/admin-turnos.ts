import { Component, inject, OnInit, signal } from '@angular/core';
import { TurnoService } from '../../services/turno';
import { ProfesionalService } from '../../services/profesional';
import { AuthService } from '../../services/auth';
import { Turno } from '../../models/turno';
import { Profesional } from '../../models/profesionales';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-admin-turnos',
  imports: [],
  templateUrl: './admin-turnos.html',
  styleUrl: './admin-turnos.css',
})
export class AdminTurnos implements OnInit {

  private turnoService = inject(TurnoService);
  private profesionalService = inject(ProfesionalService);
  private auth = inject(AuthService);

  turnos = signal<Turno[]>([]);
  profesionales = signal<Profesional[]>([]);
  usuarios = signal<Usuario[]>([]);

  ngOnInit() {
    this.cargarTurnos();
    this.profesionalService.listar().subscribe(lista => this.profesionales.set(lista));
    this.auth.listarUsuarios().subscribe(lista => this.usuarios.set(lista));
  }

  cargarTurnos() {
    this.turnoService.listarTurnos().subscribe(lista => this.turnos.set(lista));
  }

  nombreProfesional(id: number): string {
    return this.profesionales().find(p => p.id === id)?.nombre ?? 'Desconocido';
  }

  nombreUsuario(id: number): string {
    return this.usuarios().find(u => u.id === id)?.nombre ?? 'Desconocido';
  }

  claseEstado(estado: string): string {
    if (estado === 'confirmado') return 'bg-success';
    if (estado === 'cancelado') return 'bg-danger';
    return 'text-bg-warning';
  }

  cambiarEstado(id: number, estado: string) {
    this.turnoService.cambiarEstado(id, estado).subscribe(() => this.cargarTurnos());
  }
}
