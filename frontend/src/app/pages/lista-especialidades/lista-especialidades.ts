import { Component , inject,signal,OnInit } from '@angular/core';
import { EspecialidadService } from '../../services/especialidad';
import { Especialidad } from '../../models/especialidad';


@Component({
  selector: 'app-lista-especialidades',
  imports: [],
  templateUrl: './lista-especialidades.html',
  styleUrl: './lista-especialidades.css',
})
export class ListaEspecialidades implements OnInit{
  
  private servicio = inject(EspecialidadService);
  especialidades = signal<Especialidad[]>([]);
  
  ngOnInit() {
    this.servicio.listar().subscribe(lista => {
      this.especialidades.set(lista)
    });
  }
}
