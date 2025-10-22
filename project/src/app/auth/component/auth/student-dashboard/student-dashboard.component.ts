import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StudentDashboardService } from '../../student-dashboard.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-student-dashboard',
  standalone: false,
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.css'],
})
export class StudentDashboardComponent implements OnInit {
  activeTab = 'overview';
  studentData: any = {};
  notifications: any[] = [];
  unreadNotifications = 0;
  showNotificationPanel = false;
  currentUser: any = null;

  // New properties for interactive features
  searchTerm = '';
  filteredInternships: any[] = [];
  allInternships: any[] = [];
  showSearchResults = false;
  
  // Loading states
  isLoading = {
    overview: false,
    profile: false,
    internships: false,
    joboffers: false,
    trainings: false,
    applications: false,
    companies: false
  };

  constructor(
    private studentDashboardService: StudentDashboardService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get current user data from AuthService
    this.currentUser = this.authService.getCurrentUser();
    
    this.fetchData();
    // Simulate some notifications
    this.notifications = [
      { 
        id: 1, 
        title: 'New Internship Posted', 
        message: 'Google has posted a new internship opportunity.', 
        unread: true, 
        time: '2 hours ago',
        icon: 'fas fa-briefcase'
      },
      { 
        id: 2, 
        title: 'Application Status Update', 
        message: 'Your application for Microsoft has been reviewed.', 
        unread: true, 
        time: '1 day ago',
        icon: 'fas fa-file-contract'
      },
      { 
        id: 3, 
        title: 'Upcoming Event', 
        message: 'Career fair is scheduled for next week.', 
        unread: false, 
        time: '2 days ago',
        icon: 'fas fa-calendar'
      },
      { 
        id: 4, 
        title: 'Training Reminder', 
        message: 'Python training starts tomorrow at 10 AM.', 
        unread: true, 
        time: '3 days ago',
        icon: 'fas fa-graduation-cap'
      }
    ];
    this.unreadNotifications = this.notifications.filter(n => n.unread).length;
  }

  fetchData(): void {
    this.isLoading.overview = true;
    // Mock data since backend endpoints don't exist
    setTimeout(() => {
      this.studentData = {
        profile: {
          name: this.currentUser?.name || 'Student Name',
          email: this.currentUser?.email || 'student@example.com',
          course: this.currentUser?.course || 'Computer Engineering',
          batch: this.currentUser?.batch || 2025,
          rollNumber: 'CS2025001',
          cgpa: 8.7
        },
        stats: {
          internships: 5,
          jobOffers: 3,
          trainings: 8,
          applications: 12
        },
        recentActivity: [
          {
            id: 1,
            type: 'application',
            title: 'Application Submitted',
            description: 'You applied for Software Engineer position at Microsoft',
            time: '2 hours ago'
          },
          {
            id: 2,
            type: 'internship',
            title: 'New Internship Posted',
            description: 'Summer internship at Google is now available',
            time: '1 day ago'
          },
          {
            id: 3,
            type: 'event',
            title: 'Upcoming Event',
            description: 'Campus placement drive starts next week',
            time: '2 days ago'
          },
          {
            id: 4,
            type: 'training',
            title: 'Training Completed',
            description: 'You completed Python programming training',
            time: '3 days ago'
          }
        ],
        upcomingEvents: [
          {
            id: 1,
            title: 'Campus Placement Drive',
            date: '2025-10-15',
            time: '09:00 AM',
            location: 'Main Auditorium'
          },
          {
            id: 2,
            title: 'Mock Interviews',
            date: '2025-10-20',
            time: '10:00 AM',
            location: 'Interview Hall'
          },
          {
            id: 3,
            title: 'Industry Talk',
            date: '2025-10-25',
            time: '02:00 PM',
            location: 'Seminar Hall'
          }
        ],
        skillProgress: [
          { skill: 'Programming', level: 85 },
          { skill: 'Communication', level: 70 },
          { skill: 'Problem Solving', level: 90 },
          { skill: 'Teamwork', level: 75 }
        ]
      };
      
      // Initialize filtered internships with all internships
      this.allInternships = [
        {
          id: 1,
          title: 'Software Development Intern',
          company: 'Google',
          location: 'Mountain View, CA',
          duration: '3 months',
          stipend: '$2500/month',
          status: 'open',
          posted: '2 days ago'
        },
        {
          id: 2,
          title: 'Data Science Intern',
          company: 'Microsoft',
          location: 'Redmond, WA',
          duration: '6 months',
          stipend: '$2200/month',
          status: 'open',
          posted: '1 week ago'
        },
        {
          id: 3,
          title: 'Frontend Developer',
          company: 'Amazon',
          location: 'Seattle, WA',
          duration: '4 months',
          stipend: '$2000/month',
          status: 'closed',
          posted: '2 weeks ago'
        }
      ];
      this.filteredInternships = [...this.allInternships];
      this.isLoading.overview = false;
    }, 800);
  }

  setTab(tab: string): void {
    this.activeTab = tab;
    // Load data for the selected tab if not already loaded
    switch(tab) {
      case 'internships':
        if (!this.studentData.internships) {
          this.loadInternships();
        }
        break;
      case 'companies':
        if (!this.studentData.companies) {
          this.loadCompanies();
        }
        break;
      case 'trainings':
        if (!this.studentData.trainings) {
          this.loadTrainings();
        }
        break;
    }
  }

  loadInternships(): void {
    this.isLoading.internships = true;
    // Mock data
    setTimeout(() => {
      this.studentData.internships = [
        {
          id: 1,
          title: 'Software Development Intern',
          company: 'Google',
          location: 'Mountain View, CA',
          duration: '3 months',
          stipend: '$2500/month',
          status: 'open',
          posted: '2 days ago'
        },
        {
          id: 2,
          title: 'Data Science Intern',
          company: 'Microsoft',
          location: 'Redmond, WA',
          duration: '6 months',
          stipend: '$2200/month',
          status: 'open',
          posted: '1 week ago'
        }
      ];
      this.allInternships = this.studentData.internships;
      this.filteredInternships = [...this.studentData.internships];
      this.isLoading.internships = false;
    }, 800);
  }

  loadCompanies(): void {
    this.isLoading.companies = true;
    // Mock data
    setTimeout(() => {
      this.studentData.companies = [
        { id: 1, name: 'Google', openings: 15, locations: ['Mountain View', 'New York'] },
        { id: 2, name: 'Microsoft', openings: 12, locations: ['Redmond', 'Seattle'] },
        { id: 3, name: 'Amazon', openings: 8, locations: ['Seattle', 'Boston'] },
        { id: 4, name: 'Apple', openings: 10, locations: ['Cupertino', 'Austin'] },
        { id: 5, name: 'Meta', openings: 7, locations: ['Menlo Park', 'New York'] },
        { id: 6, name: 'Netflix', openings: 5, locations: ['Los Gatos', 'Seattle'] }
      ];
      this.isLoading.companies = false;
    }, 800);
  }

  loadTrainings(): void {
    this.isLoading.trainings = true;
    // Mock data
    setTimeout(() => {
      this.studentData.trainings = [
        { id: 1, title: 'Python Programming', duration: '4 weeks', status: 'Completed', progress: 100 },
        { id: 2, title: 'Data Structures & Algorithms', duration: '6 weeks', status: 'In Progress', progress: 75 },
        { id: 3, title: 'Web Development', duration: '8 weeks', status: 'Not Started', progress: 0 },
        { id: 4, title: 'Machine Learning', duration: '10 weeks', status: 'Not Started', progress: 0 }
      ];
      this.isLoading.trainings = false;
    }, 800);
  }

  // New methods for enhanced functionality
  toggleNotificationPanel(): void {
    this.showNotificationPanel = !this.showNotificationPanel;
    if (this.showNotificationPanel) {
      // Mark notifications as read when panel is opened
      this.notifications.forEach(n => n.unread = false);
      this.unreadNotifications = 0;
    }
  }

  searchInternships(): void {
    if (this.searchTerm.trim()) {
      this.filteredInternships = this.allInternships.filter(internship => 
        internship.title?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        internship.company?.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
      this.showSearchResults = true;
    } else {
      this.filteredInternships = [...this.allInternships];
      this.showSearchResults = false;
    }
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filteredInternships = [...this.allInternships];
    this.showSearchResults = false;
  }

  applyForInternship(internshipId: string): void {
    // Simulate application process
    const confirmed = confirm(`Are you sure you want to apply for this internship?`);
    if (confirmed) {
      alert(`Applied for internship #${internshipId} successfully! You will receive a confirmation email shortly.`);
    }
  }

  // ✅ Logout method
  logout(): void {
    // Clear user data from localStorage
    this.authService.clearUserData();
    // Navigate to login page
    this.router.navigate(['']);
  }

  // New methods for enhanced functionality
  getTabTitle(tab: string): string {
    const titles: { [key: string]: string } = {
      'overview': 'Dashboard Overview',
      'profile': 'My Profile',
      'internships': 'Internship Opportunities',
      'joboffers': 'Job Offers',
      'trainings': 'Training Programs',
      'applications': 'My Applications',
      'notifications': 'Notifications',
      'companies': 'Company Listings'
    };
    return titles[tab] || tab;
  }

  refreshData(): void {
    this.fetchData();
    // Show a refresh animation or message
    console.log('Data refreshed');
  }

  navigateToCompanies(): void {
    this.setTab('companies');
  }

  navigateToProfile(): void {
    this.setTab('profile');
  }

  navigateToApplications(): void {
    this.setTab('applications');
  }

  // Format date for display
  formatDate(dateString: string): string {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  }

  // Get status badge class
  getStatusClass(status: string): string {
    const statusClasses: { [key: string]: string } = {
      'open': 'status-open',
      'closed': 'status-closed',
      'pending': 'status-pending',
      'approved': 'status-approved',
      'rejected': 'status-rejected',
      'completed': 'status-completed',
      'in progress': 'status-in-progress'
    };
    return statusClasses[status?.toLowerCase()] || 'status-default';
  }

  // Get skill level class
  getSkillLevelClass(level: number): string {
    if (level >= 80) return 'skill-high';
    if (level >= 60) return 'skill-medium';
    return 'skill-low';
  }
}