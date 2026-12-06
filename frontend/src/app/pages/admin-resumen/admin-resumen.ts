import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { TurnoService } from '../../services/turno';
import { AuthService } from '../../services/auth';
import { Turno } from '../../models/turno';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-admin-resumen',
  imports: [],
  templateUrl: './admin-resumen.html',
  styleUrl: './admin-resumen.css',
})
export class AdminResumen implements OnInit {

  private turnoService = inject(TurnoService);
  private auth = inject(AuthService);

  turnos = signal<Turno[]>([]);
  usuarios = signal<Usuario[]>([]);

  totalTurnos = computed(() => this.turnos().length);
  turnosPendientes = computed(() => this.turnos().filter(t => t.estado === 'pendiente').length);
  turnosConfirmados = computed(() => this.turnos().filter(t => t.estado === 'confirmado').length);
  totalPacientes = computed(() => this.usuarios().filter(u => u.rol === 'user').length);

  ngOnInit() {
    this.turnoService.listarTurnos().subscribe(lista => this.turnos.set(lista));
    this.auth.listarUsuarios().subscribe(lista => this.usuarios.set(lista));
  }
}
