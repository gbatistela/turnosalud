import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Turno } from '../models/turno';

@Injectable({
  providedIn: 'root',
})
export class TurnoService {

  private http = inject(HttpClient);
  private url = 'http://127.0.0.1:8000/api/v1/turnos/';

  reservar(turno: Omit<Turno,'id' | 'hora_fin'>) {
    return this.http.post<Turno>(this.url,turno);
    
  }
  
  listarPorUsuario(usuarioId:number) {
    return this.http.get<Turno[]>(`${this.url}?paciente_id=${usuarioId}`);
    
  }

  listarTurnos() {
    return this.http.get<Turno[]>(this.url)
  }

  cambiarEstado(id : number, estado : string) {
    return this.http.patch<Turno>(`${this.url}${id}/`, { estado });
  }

}
