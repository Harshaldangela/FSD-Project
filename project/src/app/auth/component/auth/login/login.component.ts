import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  myForm: FormGroup;
  isSubmitting = false;
  showPassword = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.myForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(6)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  submitLogin() {
    if (this.myForm.valid) {
      this.isSubmitting = true;
      // Simulate API call
      setTimeout(() => {
        console.log('Login Data:', this.myForm.value);
        this.isSubmitting = false;
        // Navigate to student dashboard instead of generic dashboard
        this.router.navigate(['/auth/student-dashboard']);
      }, 1500);
    } else {
      console.log('Form is invalid!');
    }
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
    const passwordField = document.getElementById('password') as HTMLInputElement;
    if (passwordField) {
      passwordField.type = this.showPassword ? 'text' : 'password';
    }
    
    // Toggle the eye icon
    const eyeIcon = document.querySelector('.toggle-password');
    if (eyeIcon) {
      eyeIcon.classList.toggle('fa-eye', !this.showPassword);
      eyeIcon.classList.toggle('fa-eye-slash', this.showPassword);
    }
  }
}