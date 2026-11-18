import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { ConstantPool } from '@angular/compiler';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private auth = inject(AuthService);

  formulario = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
  });

  get email() { return this.formulario.controls.email; }
  get password() { return this.formulario.controls.password; }

  enviar() {

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    
    const { email , password } = this.formulario.value;

    this.auth.login(email!,password!).subscribe(usuarios => {
      if (usuarios.length === 1) {
        console.log('Login Correcto',usuarios[0]);
      } else {
        console.log('Credenciales incorrectas');
      }
  })
  }
  
};