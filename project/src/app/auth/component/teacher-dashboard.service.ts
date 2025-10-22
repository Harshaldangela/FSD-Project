import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TeacherDashboardService {
  private readonly API_URL = '/api/teacher';

  constructor(private http: HttpClient) {}

  getOverview(): Observable<any> {
    // Return mock data since backend endpoint doesn't exist
    const mockData = {
      description: 'Welcome to your faculty dashboard. Here you can manage your students, view reports, and track placement activities.'
    };
    return of(mockData);
  }

  getProfile(): Observable<any> {
    // Return mock data since backend endpoint doesn't exist
    const mockData = {
      name: 'Dr. Smith Johnson',
      subject: 'Computer Science',
      email: 'smith.johnson@college.edu',
      contact: '+1 234 567 8900',
      experience: '15 years',
      qualifications: 'Ph.D. in Computer Science',
      department: 'Computer Engineering'
    };
    return of(mockData);
  }

  getStudents(): Observable<any> {
    // Return mock data since backend endpoint doesn't exist
    const mockData = [
      'John Doe - B.Tech CS - Placed at Google',
      'Jane Smith - B.Tech CS - Interview at Microsoft',
      'Robert Brown - B.Tech CS - In Training',
      'Emily Davis - B.Tech CS - Available'
    ];
    return of(mockData);
  }

  getReports(): Observable<any> {
    // Return mock data since backend endpoint doesn't exist
    const mockData = [
      'Placement Statistics Q3 - Completed',
      'Student Performance Report - Completed',
      'Industry Feedback - Pending'
    ];
    return of(mockData);
  }
}