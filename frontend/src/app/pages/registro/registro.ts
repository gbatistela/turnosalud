import { Component, inject , signal} from '@angular/core';
import { FormGroup,FormControl,Validators,ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';


@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {

  private auth = inject(AuthService);
  private router = inject(Router);
  mensajeError = signal('');

  formulario = new FormGroup({
    nombre: new FormControl('',[Validators.required,Validators.minLength(3)]),
    email:  new FormControl('',[Validators.required,Validators.email]),
    password: new FormControl('',[Validators.required, Validators.minLength(8)]),

  });

  get nombre() {return this.formulario.controls.nombre}
  get email() {return this.formulario.controls.email}
  get password() {return this.formulario.controls.password}

  enviar() {

    this.mensajeError.set('');
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const {nombre,email,password} = this.formulario.value;

    this.auth.registrar({
      nombre: nombre!,
      email: email!,
      password:password!,
    }).subscribe({
    next: () => this.router.navigate(['/login']),
    error: (err) => this.mensajeError.set(err.status === 0
      ? 'No hay conexión con el servidor. Intentá de nuevo en unos minutos.'
      : 'No se pudo crear la cuenta. Probá con otro email.'),
    });

  }



}
