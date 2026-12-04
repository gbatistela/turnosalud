import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { TurnoService } from '../../services/turno';
import { Turno } from '../../models/turno';
import { ProfesionalService } from '../../services/profesional';
import { Profesional } from '../../models/profesionales';

@Component({
  selector: 'app-panel-paciente',
  imports: [RouterLink],
  templateUrl: './panel-paciente.html',
  styleUrl: './panel-paciente.css',
})
export class PanelPaciente implements OnInit{
    auth = inject(AuthService);
    private turnoService = inject(TurnoService);
    private profesionalService = inject(ProfesionalService);

    profesionales = signal<Profesional[]>([]);

    turnos = signal<Turno[]>([]);

    ngOnInit() {
      const usuario = this.auth.usuarioActual();
      if (usuario) {
        this.turnoService.listarPorUsuario(usuario.id).subscribe(lista => this.turnos.set(lista));
      }
      this.profesionalService.listar().subscribe(lista => this.profesionales.set(lista));
    }


    nombreProfesional(id: number): string {
      return this.profesionales().find(p => p.id === id)?.nombre ?? 'Desconocido';
    }
}
