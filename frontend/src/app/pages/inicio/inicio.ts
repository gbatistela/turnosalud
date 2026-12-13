import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EspecialidadService } from '../../services/especialidad';
import { ProfesionalService } from '../../services/profesional';
import { Especialidad } from '../../models/especialidad';
import { Profesional } from '../../models/profesionales';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit {
  private especialidadService = inject(EspecialidadService);
  private profesionalService = inject(ProfesionalService);

  especialidades = signal<Especialidad[]>([]);
  profesionales = signal<Profesional[]>([]);
  mensajeError = signal('');

  ngOnInit() {
    this.especialidadService.listar().subscribe({
      next: lista => this.especialidades.set(lista),
      error: () => this.mensajeError.set('No se pudieron cargar las especialidades. Intentá de nuevo en unos minutos.'),
    });
    this.profesionalService.listar().subscribe({
      next: lista => this.profesionales.set(lista),
      error: () => this.mensajeError.set('No se pudieron cargar las especialidades. Intentá de nuevo en unos minutos.'),
    });
  }

  iniciales(nombre: string): string {
    return nombre.slice(0, 2).toUpperCase();
  }

  cantidadProfesionales(id: number): number {
    return this.profesionales().filter(p => p.especialidad_id === id).length;
  }
}
