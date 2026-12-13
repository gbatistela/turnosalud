import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Especialidad } from '../models/especialidad';
import { API_URL } from '../config';

@Injectable({
  providedIn: 'root',
})
export class EspecialidadService {
  private http = inject(HttpClient)
  private url = API_URL + 'especialidades/';

  listar(){
    return this.http.get<Especialidad[]>(this.url);
  }
}
