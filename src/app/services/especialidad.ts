import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Especialidad } from '../models/especialidad';

@Injectable({
  providedIn: 'root',
})
export class EspecialidadService {
  private http = inject(HttpClient)
  private url = 'http://localhost:3000/especialidades';

  listar(){
    return this.http.get<Especialidad[]>(this.url);
  }
}
