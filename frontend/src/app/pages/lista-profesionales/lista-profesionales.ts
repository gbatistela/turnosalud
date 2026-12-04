import { Component, inject , signal , OnInit } from '@angular/core';
import { ProfesionalService } from '../../services/profesional';
import { Profesional } from '../../models/profesionales';

@Component({
  selector: 'app-lista-profesionales',
  imports: [],
  templateUrl: './lista-profesionales.html',
  styleUrl: './lista-profesionales.css',
})
export class ListaProfesionales implements OnInit{
  
  private servicio = inject(ProfesionalService);
  profesionales = signal<Profesional[]>([]);

  ngOnInit() {
    this.servicio.listar().subscribe(lista => {
      this.profesionales.set(lista)
    });
  }
}
