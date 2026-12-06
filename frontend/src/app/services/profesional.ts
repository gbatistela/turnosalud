import { Injectable , inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Profesional } from '../models/profesionales';
import { API_URL } from '../config';

@Injectable({
  providedIn: 'root',
})
export class ProfesionalService {
  private http = inject(HttpClient);
  private url = API_URL + 'profesionales/';
  
  listar() {
    return this.http.get<Profesional[]>(this.url);
}

  disponibilidad(id: number, fecha: string) {
    return this.http.get<string[]>(`${this.url}${id}/disponibilidad/?fecha=${fecha}`);
  }
}
