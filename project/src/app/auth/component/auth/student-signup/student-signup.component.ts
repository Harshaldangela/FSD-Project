import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-student-signup',
  standalone: false,
  templateUrl: './student-signup.component.html',
  styleUrls: ['./student-signup.component.css'],
})
export class StudentSignupComponent {
  signupForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  passwordStrength = 0;
  showPassword = false;
  showConfirmPassword = false;
  passwordCriteria = {
    length: false,
    lowercase: false,
    uppercase: false,
    number: false,
    special: false
  };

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
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]],
        agreeToTerms: [false, [Validators.requiredTrue]],
      },
      { validator: this.passwordMatchValidator }
    );
    
    // Add password strength checker
    this.signupForm.get('password')?.valueChanges.subscribe(value => {
      this.checkPasswordStrength(value);
    });
  }

  passwordMatchValidator(form: FormGroup) {
    return form.get('password')?.value === form.get('confirmPassword')?.value
      ? null
      : { mismatch: true };
  }

  checkPasswordStrength(password: string) {
    if (!password) {
      this.passwordStrength = 0;
      return;
    }

    let strength = 0;
    
    // Length check
    this.passwordCriteria.length = password.length >= 8;
    if (this.passwordCriteria.length) strength += 20;
    
    // Lowercase check
    this.passwordCriteria.lowercase = /[a-z]/.test(password);
    if (this.passwordCriteria.lowercase) strength += 20;
    
    // Uppercase check
    this.passwordCriteria.uppercase = /[A-Z]/.test(password);
    if (this.passwordCriteria.uppercase) strength += 20;
    
    // Number check
    this.passwordCriteria.number = /[0-9]/.test(password);
    if (this.passwordCriteria.number) strength += 20;
    
    // Special character check
    this.passwordCriteria.special = /[^A-Za-z0-9]/.test(password);
    if (this.passwordCriteria.special) strength += 20;
    
    this.passwordStrength = strength;
  }

  getPasswordStrengthText(): string {
    if (this.passwordStrength < 40) return 'Weak';
    if (this.passwordStrength < 80) return 'Medium';
    return 'Strong';
  }

  getPasswordStrengthColor(): string {
    if (this.passwordStrength < 40) return '#e74c3c';
    if (this.passwordStrength < 80) return '#f39c12';
    return '#27ae60';
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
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
        contact: 'N/A', // Provide a default contact value
        password: this.signupForm.value.password,
        batch: 2025, // Default batch value
        course: 'Computer Science' // Default course value
      };

      this.authService.studentSignup(formData).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.successMessage =
              'Registration successful! Redirecting to dashboard...';
            setTimeout(() => {
              // Navigate to student dashboard instead of login page
              this.router.navigate(['/auth/student-dashboard']);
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