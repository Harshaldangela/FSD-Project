import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-student-login',
  standalone: false,
  templateUrl: './slogin.component.html',
  styleUrls: ['./slogin.component.css'],
})
export class SloginComponent {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  showPassword = false; // Added for password visibility toggle

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService // Inject AuthService
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(4)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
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

      this.authService.studentLogin(credentials).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            // Store user data in localStorage
            this.authService.storeUserData(response);
            this.router.navigate(['/auth/student-dashboard']);
          } else {
            this.errorMessage = response.error || 'Invalid credentials';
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
            this.errorMessage = 'Login failed. Please try again.';
          }
        },
      });
    }
  }

  // Toggle password visibility
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
  forgotPassword() {
    this.router.navigate(['/auth/forgot-password'], {
      queryParams: { userType: 'student' },
    });
  }
}