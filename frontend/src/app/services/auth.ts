import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../models/usuario';
import { API_URL } from '../config';


@Injectable({ providedIn: 'root',})
export class AuthService {
  private http = inject(HttpClient);
  private url = API_URL;
  
  usuarioActual = signal<Usuario | null>(this.leerSesion());


  private leerSesion(): Usuario | null {
    const guardado = localStorage.getItem('usuario');
    return guardado ? JSON.parse(guardado) : null;
  }

  guardarSesion(usuario: Usuario) {
    this.usuarioActual.set(usuario);
    localStorage.setItem('usuario', JSON.stringify(usuario));
  }

  cerrarSesion() {
    this.usuarioActual.set(null);
    localStorage.removeItem('usuario');
  }

  login(email:string, password:string) {
    return this.http.post<Usuario>(`${this.url}login/`,{email,password});
  }

  registrar(datos:{ nombre: string; email: string; password: string } ) {
    return this.http.post<Usuario>(`${this.url}registro/`,datos);
  }

  listarUsuarios() {
  return this.http.get<Usuario[]>(`${this.url}usuarios/`);
}

  cambiarRol(id: number, rol: string) {
    return this.http.patch<Usuario>(`${this.url}usuarios/${id}/`, { rol });
  }
}
