import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../models/usuario';


@Injectable({ providedIn: 'root',})
export class AuthService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/usuarios';

  login(email:string, password:string) {
    return this.http.get<Usuario[]>(`${this.url}?email=${email}&password=${password}`);
  }
}