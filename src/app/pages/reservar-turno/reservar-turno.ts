import { Component, inject, OnInit, signal } from '@angular/core';
import { FormGroup,FormControl,Validators,ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TurnoService } from '../../services/turno';
import { AuthService } from '../../services/auth';
import { ProfesionalService } from '../../services/profesional';
import { Profesional } from '../../models/profesionales';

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

  profesionales = signal<Profesional[]>([]);

  ngOnInit() {
    this.profesionalService.listar().subscribe(lista => this.profesionales.set(lista));
  }


  formulario = new FormGroup({
    profesionalId: new FormControl('', [Validators.required]),
    fecha: new FormControl('', [Validators.required]),
    horaInicio: new FormControl('', [Validators.required]),
    horaFin: new FormControl('', [Validators.required]),
    motivo: new FormControl('', [Validators.required]),
    });

    get profesionalId() { return this.formulario.controls.profesionalId; }
    get fecha() { return this.formulario.controls.fecha; }
    get horaInicio() { return this.formulario.controls.horaInicio; }
    get horaFin() { return this.formulario.controls.horaFin; }
    get motivo() { return this.formulario.controls.motivo; }

    enviar() {
      if (this.formulario.invalid) {
        this.formulario.markAllAsTouched();
        return;
      }

      const { profesionalId, fecha, horaInicio, horaFin, motivo } = this.formulario.value;

      this.turno.reservar({
        paciente_id: this.auth.usuarioActual()!.id,
        profesional_id: Number(profesionalId),
        fecha: fecha!,
        hora_inicio: horaInicio!,
        hora_fin: horaFin!,
        estado: 'pendiente',
        motivo: motivo!,
      }).subscribe(() => {
        this.router.navigate(['/paciente']);
      });
    }


  }