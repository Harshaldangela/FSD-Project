import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service'; // Updated import path

@Component({
  selector: 'app-teacher-login',
  standalone: false,
  templateUrl: './tlogin.component.html',
  styleUrls: ['./tlogin.component.css'],
})
export class TloginComponent {
  loginForm: FormGroup;
  isLoading = false;
  showPassword = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      rememberMe: [false],
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const credentials = {
        username: this.loginForm.value.username,
        password: this.loginForm.value.password,
      };

      this.authService.teacherLogin(credentials).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            // Store user data in localStorage
            this.authService.storeUserData(response);
            this.router.navigate(['/auth/teacher-dashboard']);
          } else {
            this.errorMessage = response.error || 'Login failed';
          }
        },
        error: (err) => {
          this.isLoading = false;
          // Handle HTTP errors properly
          if (err.error && err.error.error) {
            this.errorMessage = err.error.error;
          } else if (err.message) {
            this.errorMessage = err.message;
          } else {
            this.errorMessage = 'An error occurred during login';
          }
        },
      });
    }
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  navigateToForgotPassword() {
    this.router.navigate(['/auth/forgot-password'], {
      queryParams: { userType: 'teacher' },
    });
  }
}