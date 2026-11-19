import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../models/usuario';


@Injectable({ providedIn: 'root',})
export class AuthService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/usuarios';
  usuarioActual = signal<Usuario | null>(null);

  guardarSesion(usuario: Usuario) {
    this.usuarioActual.set(usuario);
  }

  cerrarSesion() {
    this.usuarioActual.set(null);
  }

  login(email:string, password:string) {
    return this.http.get<Usuario[]>(`${this.url}?email=${email}&password=${password}`);
  }

  registrar(usuario: Omit<Usuario,'id'>) {
    return this.http.post<Usuario>(this.url ,usuario);
  }
}