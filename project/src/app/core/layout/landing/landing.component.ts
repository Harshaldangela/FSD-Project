import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-placements-landing',
  standalone: false,
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css'],
})
export class LandingComponent {
  sections = [
    { id: 'about', title: 'About Placement' },
    { id: 'internship', title: 'Placement Linkage Internship' },
    { id: 'guidelines', title: 'Placement Guidelines' },
    { id: 'notification', title: 'Notification' },
    { id: 'statistics', title: 'Statistics' },
    { id: 'recruiters', title: 'Major Recruiters' },
  ];

  activeSection = 'about';

  constructor(private router: Router) {}

  navigateToLogin(): void {
    // Navigate to the proper student login page instead of generic login
    this.router.navigate(['/auth/slogin']);
  }

  navigateToTeacherLogin(): void {
    this.router.navigate(['/auth/tlogin']);
  }
}