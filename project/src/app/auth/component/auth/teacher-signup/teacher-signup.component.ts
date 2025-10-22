import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-teacher-signup',
  standalone: false,
  templateUrl: './teacher-signup.component.html',
  styleUrls: ['./teacher-signup.component.css'],
})
export class TeacherSignupComponent {
  signupForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signupForm = this.fb.group(
      {
        username: ['', [Validators.required, Validators.minLength(4)]],
        name: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
        subject: ['', [Validators.required]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]],
        agreeToTerms: [false, [Validators.requiredTrue]],
      },
      { validator: this.passwordMatchValidator }
    );
  }

  passwordMatchValidator(form: FormGroup) {
    return form.get('password')?.value === form.get('confirmPassword')?.value
      ? null
      : { mismatch: true };
  }

  onSubmit() {
    if (this.signupForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      const formData = {
        username: this.signupForm.value.username,
        name: this.signupForm.value.name,
        email: this.signupForm.value.email,
        subject: this.signupForm.value.subject,
        password: this.signupForm.value.password,
        contact: 'N/A' // Provide a default contact value
      };

      this.authService.teacherSignup(formData).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.successMessage =
              'Registration successful! Redirecting to login...';
            setTimeout(() => {
              this.router.navigate(['/auth/tlogin']);
            }, 2000);
          } else {
            this.errorMessage = response.error || 'Registration failed';
          }
        },
        error: (err) => {
          this.isLoading = false;
          // Handle different types of errors
          if (err.status === 409) {
            this.errorMessage = 'Username or email already exists. Please choose a different username or email.';
          } else if (err.error && err.error.error) {
            this.errorMessage = err.error.error;
          } else if (err.message) {
            this.errorMessage = err.message;
          } else {
            this.errorMessage = 'Registration failed. Please try again.';
          }
        },
      });
    }
  }
}