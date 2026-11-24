import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Turno } from '../models/turno';

@Injectable({
  providedIn: 'root',
})
export class TurnoService {

  private http = inject(HttpClient);
  private url = 'http://localhost:3000/turnos';

  reservar(turno: Omit<Turno,'id'>) {
    return this.http.post<Turno>(this.url,turno);
    
  }
  
  listarPorUsuario(usuarioId:number) {
    return this.http.get<Turno[]>(`${this.url}?usuarioId=${usuarioId}`);
    
  }

  listarTurnos() {
    return this.http.get<Turno[]>(this.url)
  }

  cambiarEstado(id : number, estado : string) {
    return this.http.patch<Turno>(`${this.url}/${id}`, { estado });
  }

}
