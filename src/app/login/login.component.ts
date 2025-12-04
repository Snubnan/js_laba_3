import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  errorMessage = '';

  loginForm = this.fb.group({
    username: [''],
    password: ['']
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    const { username, password } = this.loginForm.value;

    if (this.auth.login(username || '', password || '')) {
      this.errorMessage = '';
      this.router.navigate(['/profile']);
    } else {
      this.errorMessage = 'Ім\'я користувача або пароль введені не вірно';
    }
  }
}
