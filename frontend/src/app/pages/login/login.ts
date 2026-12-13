import { Component, inject , signal} from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private auth = inject(AuthService);
  private router = inject(Router);
  mensajeError = signal('');

  formulario = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
  });

  get email() { return this.formulario.controls.email; }
  get password() { return this.formulario.controls.password; }

  enviar() {

    this.mensajeError.set('');
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    
    const { email , password } = this.formulario.value;

    this.auth.login(email!, password!).subscribe({
      next: usuario => {
        this.auth.guardarSesion(usuario);
        this.router.navigate([usuario.rol === 'admin' ? '/admin' : '/paciente']);
      },
      error: (err) => {
        this.mensajeError.set(err.status === 0
          ? 'No hay conexión con el servidor. Intentá de nuevo en unos minutos.'
          : 'Credenciales incorrectas');
      }
    });

}
  
};