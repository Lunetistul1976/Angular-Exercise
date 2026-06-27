import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { Role } from '../../model/LoginModel';

@Component({
  selector: 'app-register',
  imports: [MatCardModule, MatInputModule, MatFormFieldModule, MatButtonModule, ReactiveFormsModule, MatCheckboxModule, MatRadioModule, MatSelectModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  roles: Role[] = [
    {value: 'admin', viewValue: 'Admin'},
    {value: 'user', viewValue: 'User'},
    {value: 'customer', viewValue: 'Customer'}
  ];

  private builder = inject(FormBuilder);

  registerForm = this.builder.group({
    username: this.builder.control('', Validators.required),
    name: this.builder.control('', Validators.compose([Validators.required, Validators.minLength(5)])),
    email: this.builder.control('', Validators.compose([Validators.required, Validators.email])),
    role: this.builder.control('user', Validators.required),
    gender: this.builder.control('m'),
    terms: this.builder.control(true)
  })

  proceedRegister() {
    if (this.registerForm.valid){
      console.log(this.registerForm.value);
    }

  //   this.registerForm.setValue({
  //     username: 'admin',
  //     name: 'Admin',
  //     email: 'admin@gmail.com',
  //     role: 'admin',
  //     gender: 'm',
  //     terms: true
  //   })

  }
} 
