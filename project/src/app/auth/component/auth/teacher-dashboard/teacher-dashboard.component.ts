import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TeacherDashboardService } from '../../teacher-dashboard.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: false,
  templateUrl: './teacher-dashboard.component.html',
  styleUrls: ['./teacher-dashboard.component.css'],
})
export class TeacherDashboardComponent implements OnInit {
  activeTab: string = 'overview';
  data: any = {};
  isLoading = false;
  notifications: any[] = [];
  unreadNotifications = 0;
  currentUser: any = null;

  constructor(
    private dashboardService: TeacherDashboardService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get current user data from AuthService
    this.currentUser = this.authService.getCurrentUser();
    
    this.fetchData();
    // Mock notifications for demo
    this.notifications = [
      { id: 1, title: 'New Student Registration', message: '5 new students registered for your course.', unread: true, time: '2 hours ago' },
      { id: 2, title: 'Placement Update', message: 'Microsoft has shortlisted 3 of your students.', unread: true, time: '1 day ago' },
      { id: 3, title: 'Training Session', message: 'Upcoming training session on Friday.', unread: false, time: '2 days ago' }
    ];
    this.unreadNotifications = this.notifications.filter(n => n.unread).length;
  }

  setTab(tab: string): void {
    this.activeTab = tab;
    this.fetchData();
  }

  fetchData(): void {
    this.isLoading = true;
    
    // Mock data since backend endpoints don't exist
    setTimeout(() => {
      switch (this.activeTab) {
        case 'overview':
          this.data = {
            name: this.currentUser?.name || 'Faculty Member',
            subject: this.currentUser?.subject || 'Department',
            email: this.currentUser?.email || 'faculty@college.edu',
            studentsCount: 120,
            placedStudents: 85,
            pendingApplications: 12,
            upcomingEvents: [
              { title: 'Career Fair', date: '2025-10-15', type: 'event' },
              { title: 'Mock Interviews', date: '2025-10-20', type: 'interview' },
              { title: 'Industry Visit', date: '2025-10-25', type: 'visit' }
            ]
          };
          break;
        case 'profile':
          this.data = {
            name: this.currentUser?.name || 'Faculty Member',
            subject: this.currentUser?.subject || 'Department',
            email: this.currentUser?.email || 'faculty@college.edu',
            contact: this.currentUser?.contact || '+1 234 567 8900',
            experience: '15 years',
            qualifications: 'Ph.D. in Computer Science',
            department: 'Computer Engineering'
          };
          break;
        case 'students':
          this.data = [
            { id: 1, name: 'John Doe', email: 'john.doe@student.edu', course: 'B.Tech CS', status: 'Placed', company: 'Google' },
            { id: 2, name: 'Jane Smith', email: 'jane.smith@student.edu', course: 'B.Tech CS', status: 'Interview', company: 'Microsoft' },
            { id: 3, name: 'Robert Brown', email: 'robert.brown@student.edu', course: 'B.Tech CS', status: 'Training', company: '-' },
            { id: 4, name: 'Emily Davis', email: 'emily.davis@student.edu', course: 'B.Tech CS', status: 'Available', company: '-' }
          ];
          break;
        case 'reports':
          this.data = [
            { id: 1, title: 'Placement Statistics Q3', date: '2025-09-30', status: 'Completed' },
            { id: 2, title: 'Student Performance Report', date: '2025-09-25', status: 'Completed' },
            { id: 3, title: 'Industry Feedback', date: '2025-09-20', status: 'Pending' }
          ];
          break;
        case 'notifications':
          // Data is already in this.notifications
          break;
      }
      this.isLoading = false;
    }, 800);
  }

  logout(): void {
    // Clear user data from localStorage
    this.authService.clearUserData();
    // Navigate to login page
    this.router.navigate(['/auth/tlogin']);
  }

  refreshData(): void {
    this.fetchData();
  }

  getStatusClass(status: string): string {
    const statusClasses: { [key: string]: string } = {
      'Placed': 'status-placed',
      'Interview': 'status-interview',
      'Training': 'status-training',
      'Available': 'status-available'
    };
    return statusClasses[status] || 'status-default';
  }

  viewStudentDetails(studentId: number): void {
    alert(`Viewing details for student ID: ${studentId}`);
  }

  generateReport(reportId: number): void {
    alert(`Generating report ID: ${reportId}`);
  }

  // New method to get tab titles
  getTabTitle(tab: string): string {
    const titles: { [key: string]: string } = {
      'overview': 'Dashboard Overview',
      'profile': 'My Profile',
      'students': 'Student Management',
      'reports': 'Reports & Analytics',
      'notifications': 'Notifications'
    };
    return titles[tab] || tab;
  }
}