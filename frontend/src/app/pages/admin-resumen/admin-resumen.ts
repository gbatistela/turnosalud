import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { TurnoService } from '../../services/turno';
import { AuthService } from '../../services/auth';
import { ProfesionalService } from '../../services/profesional';
import { EspecialidadService } from '../../services/especialidad';
import { Turno } from '../../models/turno';
import { Usuario } from '../../models/usuario';
import { Profesional } from '../../models/profesionales';
import { Especialidad } from '../../models/especialidad';

@Component({
  selector: 'app-admin-resumen',
  imports: [],
  templateUrl: './admin-resumen.html',
  styleUrl: './admin-resumen.css',
})
export class AdminResumen implements OnInit {

  private turnoService = inject(TurnoService);
  private auth = inject(AuthService);
  private profesionalService = inject(ProfesionalService);
  private especialidadService = inject(EspecialidadService);

  turnos = signal<Turno[]>([]);
  usuarios = signal<Usuario[]>([]);
  profesionales = signal<Profesional[]>([]);
  especialidades = signal<Especialidad[]>([]);

  totalTurnos = computed(() => this.turnos().length);
  turnosPendientes = computed(() => this.turnos().filter(t => t.estado === 'pendiente').length);
  turnosConfirmados = computed(() => this.turnos().filter(t => t.estado === 'confirmado').length);
  turnosCancelados = computed(() => this.turnos().filter(t => t.estado === 'cancelado').length);
  totalPacientes = computed(() => this.usuarios().filter(u => u.rol === 'user').length);

  // porcentaje de turnos cancelados sobre el total (0 si todavía no hay turnos)
  tasaCancelacion = computed(() => {
    const total = this.totalTurnos();
    return total === 0 ? 0 : Math.round((this.turnosCancelados() / total) * 100);
  });

  // turnos que no están cancelados: son los que realmente ocupan agenda
  private turnosActivos = computed(() => this.turnos().filter(t => t.estado !== 'cancelado'));

  // cantidad de turnos activos por especialidad, de mayor a menor
  turnosPorEspecialidad = computed(() => {
    const activos = this.turnosActivos();
    const filas = this.especialidades().map(e => {
      const cantidad = activos.filter(t =>
        this.profesionales().find(p => p.id === t.profesional_id)?.especialidad_id === e.id
      ).length;
      return { nombre: e.nombre, cantidad };
    });
    return filas.sort((a, b) => b.cantidad - a.cantidad);
  });

  maxPorEspecialidad = computed(() =>
    Math.max(1, ...this.turnosPorEspecialidad().map(f => f.cantidad))
  );

  // profesional con más turnos activos (o undefined si no hay turnos)
  profesionalTop = computed(() => {
    const filas = this.profesionales().map(p => ({
      nombre: p.nombre,
      cantidad: this.turnosActivos().filter(t => t.profesional_id === p.id).length,
    }));
    const mejor = filas.sort((a, b) => b.cantidad - a.cantidad)[0];
    return mejor && mejor.cantidad > 0 ? mejor : undefined;
  });

  // los próximos 5 turnos no cancelados desde hoy
  proximosTurnos = computed(() => {
    const hoy = new Date().toLocaleDateString('en-CA');
    return this.turnosActivos()
      .filter(t => t.fecha >= hoy)
      .sort((a, b) => (a.fecha + a.hora_inicio).localeCompare(b.fecha + b.hora_inicio))
      .slice(0, 5);
  });

  ngOnInit() {
    this.turnoService.listarTurnos().subscribe(lista => this.turnos.set(lista));
    this.auth.listarUsuarios().subscribe(lista => this.usuarios.set(lista));
    this.profesionalService.listar().subscribe(lista => this.profesionales.set(lista));
    this.especialidadService.listar().subscribe(lista => this.especialidades.set(lista));
  }

  nombreProfesional(id: number): string {
    return this.profesionales().find(p => p.id === id)?.nombre ?? 'Desconocido';
  }

  nombreUsuario(id: number): string {
    return this.usuarios().find(u => u.id === id)?.nombre ?? 'Desconocido';
  }
}
