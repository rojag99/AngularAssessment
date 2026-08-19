import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../services/auth';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  userLoginForm: FormGroup;
  errorMessage = '';
  constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router
  ) {
    this.userLoginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(4)]]
    });

  }
  onSubmit(): void {

    if (this.userLoginForm.invalid) {

      this.userLoginForm.markAllAsTouched();

      return;
    }

    const username =
      this.userLoginForm.value.username;

    const password =
      this.userLoginForm.value.password;

    this.errorMessage = '';

    this.authService
      .userlogin(username, password)
      .subscribe({

        next: (response: any) => {

          console.log('Login response:', response);

          if (response.token) {

            this.authService.saveToken(
              response.token
            );

            console.log('Token stored');

            this.router.navigate(['/products']);

          } else {

            this.errorMessage =
              'Login failed. Token not received.';

          }

        },

        error: (error: any) => {

          console.error('Login error:', error);

          this.errorMessage =
            'Invalid username or password.';

        }

      });

  }

}