import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('turnosalud');

  menuAbierto = signal(false);
  auth = inject(AuthService);
  private router = inject(Router);

  salir() {
    this.auth.cerrarSesion();
    this.router.navigate(['/inicio']);
  }

}
