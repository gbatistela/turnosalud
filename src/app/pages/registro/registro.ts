import { Component, inject } from '@angular/core';
import { FormGroup,FormControl,Validators,ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';


@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {

  private auth = inject(AuthService);
  private router = inject(Router);

  formulario = new FormGroup({
    nombre: new FormControl('',[Validators.required,Validators.minLength(3)]),
    email:  new FormControl('',[Validators.required,Validators.email]),
    password: new FormControl('',[Validators.required, Validators.minLength(8)]),

  });

  get nombre() {return this.formulario.controls.nombre}
  get email() {return this.formulario.controls.email}
  get password() {return this.formulario.controls.password}

  enviar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const {nombre,email,password} = this.formulario.value;

    this.auth.registrar({
      nombre: nombre!,
      email: email!,
      password:password!,
      rol: 'user',
    }).subscribe(() => {
      this.router.navigate(['/login']);
    });
  }



}
