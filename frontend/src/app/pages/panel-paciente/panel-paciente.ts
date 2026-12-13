import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { TurnoService } from '../../services/turno';
import { Turno } from '../../models/turno';
import { ProfesionalService } from '../../services/profesional';
import { Profesional } from '../../models/profesionales';

@Component({
  selector: 'app-panel-paciente',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './panel-paciente.html',
  styleUrl: './panel-paciente.css',
})
export class PanelPaciente implements OnInit{
    auth = inject(AuthService);
    private turnoService = inject(TurnoService);
    private profesionalService = inject(ProfesionalService);

    profesionales = signal<Profesional[]>([]);

    turnos = signal<Turno[]>([]);

    hoy = new Date().toLocaleDateString('en-CA');
    confirmandoId = signal<number | null>(null);
    reprogramando = signal<Turno | null>(null);
    horariosLibres = signal<string[]>([]);
    sinHorarios = signal(false);
    mensajeError = signal('');

    formulario = new FormGroup({
      fecha: new FormControl('', [Validators.required]),
      horaInicio: new FormControl('', [Validators.required]),
    });

    fechaCorta(fecha: string): string {
      const [anio, mes, dia] = fecha.split('-');
      return `${dia}/${mes}/${anio}`;
    }

    claseEstado(estado: string): string {
      if (estado === 'confirmado') return 'text-bg-success';
      if (estado === 'cancelado') return 'text-bg-danger';
      return 'text-bg-warning';
    }

    cantidad(estado: string): number {
      return this.turnos().filter(t => t.estado === estado).length;
    }

    ngOnInit() {
      this.cargarTurnos();
      this.profesionalService.listar().subscribe(lista => this.profesionales.set(lista));
    }

    cargarTurnos() {
      const usuario = this.auth.usuarioActual();
      if (usuario) {
        this.turnoService.listarPorUsuario(usuario.id).subscribe(lista => this.turnos.set(lista));
      }
    }

    nombreProfesional(id: number): string {
      return this.profesionales().find(p => p.id === id)?.nombre ?? 'Desconocido';
    }

    // Solo se puede cancelar o reprogramar un turno que no esté cancelado ni sea de una fecha pasada.
    puedeModificar(t: Turno): boolean {
      return t.estado !== 'cancelado' && t.fecha >= this.hoy;
    }

    pedirCancelar(id: number) {
      this.reprogramando.set(null);
      this.mensajeError.set('');
      this.confirmandoId.set(id);
    }

    cancelar(id: number) {
      this.turnoService.cambiarEstado(id, 'cancelado').subscribe({
        next: () => {
          this.confirmandoId.set(null);
          this.cargarTurnos();
        },
        error: (err) => this.mostrarError(err, 'No se pudo cancelar el turno.'),
      });
    }

    abrirReprogramar(turno: Turno) {
      this.confirmandoId.set(null);
      this.mensajeError.set('');
      this.formulario.reset({ fecha: '', horaInicio: '' });
      this.horariosLibres.set([]);
      this.sinHorarios.set(false);
      this.reprogramando.set(turno);
    }

    cerrarReprogramar() {
      this.reprogramando.set(null);
      this.mensajeError.set('');
    }

    cargarHorarios() {
      const turno = this.reprogramando();
      const fecha = this.formulario.value.fecha;
      this.formulario.controls.horaInicio.setValue('');
      if (!turno || !fecha) {
        return;
      }
      this.profesionalService.disponibilidad(turno.profesional_id, fecha).subscribe(lista => {
        this.horariosLibres.set(lista);
        this.sinHorarios.set(lista.length === 0);
      });
    }

    guardarReprogramacion() {
      this.mensajeError.set('');
      const turno = this.reprogramando();
      if (!turno || this.formulario.invalid) {
        this.formulario.markAllAsTouched();
        return;
      }
      const { fecha, horaInicio } = this.formulario.value;
      this.turnoService.reprogramar(turno.id, fecha!, horaInicio!).subscribe({
        next: () => {
          this.reprogramando.set(null);
          this.cargarTurnos();
        },
        error: (err) => {
          this.mostrarError(err, 'No se pudo reprogramar el turno. Revisá los datos.');
          this.cargarHorarios();
        },
      });
    }

    private mostrarError(err: { status: number; error?: { non_field_errors?: string[] } }, porDefecto: string) {
      if (err.status === 0) {
        this.mensajeError.set('No hay conexión con el servidor. Intentá de nuevo en unos minutos.');
        return;
      }
      this.mensajeError.set(err.error?.non_field_errors?.[0] ?? porDefecto);
    }
}
