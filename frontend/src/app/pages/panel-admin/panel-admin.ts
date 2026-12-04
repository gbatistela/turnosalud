import { Component,computed , inject, OnInit, signal } from '@angular/core';
import { TurnoService } from '../../services/turno';
import { Turno } from '../../models/turno';
import { ProfesionalService } from '../../services/profesional';
import { Profesional } from '../../models/profesionales';
import { AuthService } from '../../services/auth';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-panel-admin',
  imports: [],
  templateUrl: './panel-admin.html',
  styleUrl: './panel-admin.css',
})
export class PanelAdmin implements OnInit{
  
  private turnoService = inject(TurnoService);
  private profesionalService = inject(ProfesionalService);
  private auth = inject(AuthService);


  turnos = signal<Turno[]>([]);
  profesionales = signal<Profesional[]>([]);
  usuarios = signal<Usuario[]>([]);

  totalTurnos = computed(() => this.turnos().length)
  turnosPendientes =  computed(() => this.turnos().filter(t => t.estado === 'pendiente').length);
  turnosConfirmados = computed(() => this.turnos().filter(t => t.estado === 'confirmado').length);
  totalPacientes = computed(() => this.usuarios().filter(u => u.rol === 'user').length);
    


  ngOnInit() {

    this.turnoService.listarTurnos().subscribe(lista => this.turnos.set(lista));
    this.profesionalService.listar().subscribe(lista => this.profesionales.set(lista));  
    this.cargarUsuarios();

    }

    cargarTurnos() {
      this.turnoService.listarTurnos().subscribe(lista => this.turnos.set(lista));
    }

    cargarUsuarios(){
      this.auth.listarUsuarios().subscribe(lista => this.usuarios.set(lista));
    }

    nombreProfesional(id: number): string {
    return this.profesionales().find(p => p.id === id)?.nombre ?? 'Desconocido';
    }

    nombreUsuario(id: number): string {
      return this.usuarios().find(u => u.id === id)?.nombre ?? 'Desconocido';
    }

    cambiarEstado(id:number , estado:string) {
      this.turnoService.cambiarEstado(id,estado).subscribe(() => this.cargarTurnos());
    }

    cambiarRol(id : number, rol : string) {
      this.auth.cambiarRol(id,rol).subscribe(() => this.cargarUsuarios());
    }

    
  }
