import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('turnosalud');

  auth = inject(AuthService);
  private router = inject(Router);

  salir() {
    this.auth.cerrarSesion();
    this.router.navigate(['/inicio']);
  }

}
