import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-admin-usuarios',
  imports: [],
  templateUrl: './admin-usuarios.html',
  styleUrl: './admin-usuarios.css',
})
export class AdminUsuarios implements OnInit {

  private auth = inject(AuthService);

  usuarios = signal<Usuario[]>([]);

  ngOnInit() {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.auth.listarUsuarios().subscribe(lista => this.usuarios.set(lista));
  }

  cambiarRol(id: number, rol: string) {
    this.auth.cambiarRol(id, rol).subscribe(() => this.cargarUsuarios());
  }
}
