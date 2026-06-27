import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { LoginModel } from '../../model/LoginModel';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthStore } from '../../store/auth.store';

@Component({
  selector: 'app-login',
  imports: [MatCardModule, MatInputModule, MatFormFieldModule, MatButtonModule, FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',    
})
export class Login implements OnInit{

  /** Inject the global auth store — shared across login, menu, guards, home. */
  readonly authStore = inject(AuthStore);

  loginData: LoginModel = {
    username: '',
    password: '',
    role: ''
  }
  
  ngOnInit(): void {
    this.authStore.resetForLoginPage();
  }

  proceedLogin(form: any) {
    if (form.valid) {
      
      this.authStore.login(this.loginData);
    }
  }
}
