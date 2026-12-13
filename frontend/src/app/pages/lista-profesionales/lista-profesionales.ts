import { Component, inject , signal , OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProfesionalService } from '../../services/profesional';
import { Profesional } from '../../models/profesionales';
import { EspecialidadService } from '../../services/especialidad';
import { Especialidad } from '../../models/especialidad';

@Component({
  selector: 'app-lista-profesionales',
  imports: [RouterLink],
  templateUrl: './lista-profesionales.html',
  styleUrl: './lista-profesionales.css',
})
export class ListaProfesionales implements OnInit{
  
  private servicio = inject(ProfesionalService);
  private especialidadService = inject(EspecialidadService);
  profesionales = signal<Profesional[]>([]);
  especialidades = signal<Especialidad[]>([]);
  mensajeError = signal('');

  ngOnInit() {
    this.servicio.listar().subscribe({
      next: lista => this.profesionales.set(lista),
      error: () => this.mensajeError.set('No se pudieron cargar los profesionales. Intentá de nuevo en unos minutos.'),
    });
    this.especialidadService.listar().subscribe(lista => this.especialidades.set(lista));
  }

  nombreEspecialidad(id: number): string {
    return this.especialidades().find(e => e.id === id)?.nombre ?? '';
  }
}
