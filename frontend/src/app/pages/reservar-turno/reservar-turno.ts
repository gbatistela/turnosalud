import { Component, inject, OnInit, signal } from '@angular/core';
import { FormGroup,FormControl,Validators,ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TurnoService } from '../../services/turno';
import { AuthService } from '../../services/auth';
import { ProfesionalService } from '../../services/profesional';
import { Profesional } from '../../models/profesionales';
import { EspecialidadService } from '../../services/especialidad';
import { Especialidad } from '../../models/especialidad';

@Component({
  selector: 'app-reservar-turno',
  imports: [ReactiveFormsModule],
  templateUrl: './reservar-turno.html',
  styleUrl: './reservar-turno.css',
})
export class ReservarTurno implements OnInit {

  private turno = inject(TurnoService);
  private router = inject(Router);
  private auth = inject(AuthService);
  private profesionalService = inject(ProfesionalService);
  private especialidadService = inject(EspecialidadService);

  profesionales = signal<Profesional[]>([]);
  especialidades = signal<Especialidad[]>([]);
  hoy = new Date().toLocaleDateString('en-CA');
  horariosLibres = signal<string[]>([]);
  mensajeError = signal('');



  ngOnInit() {
    this.profesionalService.listar().subscribe(lista => this.profesionales.set(lista));
    this.especialidadService.listar().subscribe(lista => this.especialidades.set(lista));
  }

  nombreEspecialidad(id: number): string {
    return this.especialidades().find(e => e.id === id)?.nombre ?? '';
  }

  cargarHorarios() {
    const {profesionalId,fecha} = this.formulario.value;
    if (!profesionalId || !fecha) {
      return;
    }
    this.profesionalService.disponibilidad(Number(profesionalId),fecha)
    .subscribe(lista => this.horariosLibres.set(lista));
  }


  formulario = new FormGroup({
    profesionalId: new FormControl('', [Validators.required]),
    fecha: new FormControl('', [Validators.required]),
    horaInicio: new FormControl('', [Validators.required]),
    motivo: new FormControl('', [Validators.required]),
    });

    get profesionalId() { return this.formulario.controls.profesionalId; }
    get fecha() { return this.formulario.controls.fecha; }
    get horaInicio() { return this.formulario.controls.horaInicio; }
    get motivo() { return this.formulario.controls.motivo; }

    enviar() {

      this.mensajeError.set('');
      if (this.formulario.invalid) {
        this.formulario.markAllAsTouched();
        return;
      }

      const { profesionalId, fecha, horaInicio, motivo } = this.formulario.value;

      this.turno.reservar({
        paciente_id: this.auth.usuarioActual()!.id,
        profesional_id: Number(profesionalId),
        fecha: fecha!,
        hora_inicio: horaInicio!,
        estado: 'pendiente',
        motivo: motivo!,
      }).subscribe({ 
        next: () => this.router.navigate(['/paciente']),
        error: (err) => {
          if (err.status === 0) {
            this.mensajeError.set('No hay conexión con el servidor. Intentá de nuevo en unos minutos.');
            return;
          }
          const detalle = err.error?.non_field_errors?.[0];
          this.mensajeError.set(detalle ?? 'No se pudo reservar el turno. Revisá los datos.');
          this.cargarHorarios();
        },
      });
    }


  }