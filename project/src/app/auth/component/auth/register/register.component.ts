import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  selectedRole: 'student' | 'teacher' | null = null;

  constructor(private router: Router) {}

  selectRole(role: 'student' | 'teacher') {
    this.selectedRole = role;
  }

  proceedToSignup() {
    if (this.selectedRole) {
      this.router.navigate([`/auth/${this.selectedRole}-signup`]);
    }
  }

  goBack() {
    this.selectedRole = null;
  }
}