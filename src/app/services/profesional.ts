import { Injectable , inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Profesional } from '../models/profesionales';

@Injectable({
  providedIn: 'root',
})
export class ProfesionalService {
  private http = inject(HttpClient);
  private url = 'http://127.0.0.1:8000/api/v1/profesionales/';
  
  listar() {
    return this.http.get<Profesional[]>(this.url);
}
}

