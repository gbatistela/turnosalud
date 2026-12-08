import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Turno } from '../models/turno';
import { API_URL } from '../config';

@Injectable({
  providedIn: 'root',
})
export class TurnoService {

  private http = inject(HttpClient);
  private url = API_URL + 'turnos/';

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
