import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-application-tracking',
  standalone: false,
  templateUrl: './application-tracking.component.html',
  styleUrls: ['./application-tracking.component.css'],
})
export class ApplicationTrackingComponent implements OnInit {
  applications = [
    {
      id: 1,
      company: 'Microsoft',
      position: 'Software Engineer Intern',
      type: 'Internship',
      status: 'pending',
      appliedDate: '2025-10-15',
      lastUpdated: '2025-10-16',
      expectedResponse: '2025-10-25'
    },
    {
      id: 2,
      company: 'Google',
      position: 'Data Analyst',
      type: 'Internship',
      status: 'accepted',
      appliedDate: '2025-10-10',
      lastUpdated: '2025-10-18',
      expectedResponse: '2025-10-20'
    },
    {
      id: 3,
      company: 'Infosys',
      position: 'Systems Engineer',
      type: 'Job',
      status: 'interview',
      appliedDate: '2025-10-05',
      lastUpdated: '2025-10-17',
      expectedResponse: '2025-10-22'
    },
    {
      id: 4,
      company: 'TCS',
      position: 'Assistant System Engineer',
      type: 'Job',
      status: 'rejected',
      appliedDate: '2025-09-28',
      lastUpdated: '2025-10-10',
      expectedResponse: '2025-10-12'
    },
    {
      id: 5,
      company: 'Amazon',
      position: 'Software Development Engineer',
      type: 'Job',
      status: 'shortlisted',
      appliedDate: '2025-09-25',
      lastUpdated: '2025-10-15',
      expectedResponse: '2025-10-28'
    },
    {
      id: 6,
      company: 'Accenture',
      position: 'Associate Software Engineer',
      type: 'Job',
      status: 'pending',
      appliedDate: '2025-09-20',
      lastUpdated: '2025-09-22',
      expectedResponse: '2025-10-15'
    }
  ];

  filteredApplications = [...this.applications];
  filterStatus = 'all';
  filterType = 'all';
  searchTerm = '';

  statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'shortlisted', label: 'Shortlisted' },
    { value: 'interview', label: 'Interview Scheduled' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'rejected', label: 'Rejected' }
  ];

  typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'Internship', label: 'Internships' },
    { value: 'Job', label: 'Jobs' }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredApplications = this.applications.filter(application => {
      const matchesSearch = application.company.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           application.position.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesStatus = this.filterStatus === 'all' || application.status === this.filterStatus;
      const matchesType = this.filterType === 'all' || application.type === this.filterType;
      
      return matchesSearch && matchesStatus && matchesType;
    });

    // Sort by applied date (newest first)
    this.filteredApplications.sort((a, b) => {
      return new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime();
    });
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }

  getStatusText(status: string): string {
    const statusText: { [key: string]: string } = {
      'pending': 'Pending Review',
      'shortlisted': 'Shortlisted',
      'interview': 'Interview Scheduled',
      'accepted': 'Accepted',
      'rejected': 'Rejected'
    };
    return statusText[status] || status;
  }

  getTypeClass(type: string): string {
    return `type-${type.toLowerCase()}`;
  }

  viewApplicationDetails(applicationId: number): void {
    // Navigate to application details page
    console.log('Viewing application details for ID:', applicationId);
  }

  withdrawApplication(applicationId: number): void {
    if (confirm('Are you sure you want to withdraw this application?')) {
      // Remove application from list
      this.applications = this.applications.filter(app => app.id !== applicationId);
      this.applyFilters();
      alert('Application withdrawn successfully!');
    }
  }

  getStatusCount(status: string): number {
    return this.applications.filter(app => app.status === status).length;
  }

  getTotalCount(): number {
    return this.applications.length;
  }
}