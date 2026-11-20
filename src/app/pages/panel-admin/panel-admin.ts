import { Component, inject, OnInit, signal } from '@angular/core';
import { TurnoService } from '../../services/turno';
import { Turno } from '../../models/turno';

@Component({
  selector: 'app-panel-admin',
  imports: [],
  templateUrl: './panel-admin.html',
  styleUrl: './panel-admin.css',
})
export class PanelAdmin implements OnInit{
  
  private turnoService = inject(TurnoService);

  turnos = signal<Turno[]>([]);

  ngOnInit() {
    this.turnoService.listarTurnos().subscribe(lista => this.turnos.set(lista));
    }
}
