import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent {
  showLoginDropdown = false;
  showSignupDropdown = false;

  toggleLoginDropdown() {
    this.showLoginDropdown = !this.showLoginDropdown;
    // Close signup dropdown when opening login
    if (this.showLoginDropdown) {
      this.showSignupDropdown = false;
    }
  }

  toggleSignupDropdown() {
    this.showSignupDropdown = !this.showSignupDropdown;
    // Close login dropdown when opening signup
    if (this.showSignupDropdown) {
      this.showLoginDropdown = false;
    }
  }

  // Close dropdowns when clicking outside
  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown')) {
      this.showLoginDropdown = false;
      this.showSignupDropdown = false;
    }
  }
}
