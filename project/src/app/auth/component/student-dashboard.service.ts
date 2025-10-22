import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StudentDashboardService {
  private readonly API_URL = '/api'; // Base API URL

  constructor(private http: HttpClient) {}

  // Get student profile data (using auth endpoint)
  getProfile(): Observable<any> {
    // This would typically get the current user's profile
    // For now, we'll return mock data or you can implement based on your auth system
    return new Observable(observer => {
      observer.next({
        name: 'John Doe',
        email: 'john.doe@example.com',
        course: 'Computer Engineering',
        batch: 2025
      });
      observer.complete();
    });
  }

  // Get all internships
  getInternships(): Observable<any> {
    return this.http.get(`${this.API_URL}/internships`);
  }

  // Get all companies
  getCompanies(): Observable<any> {
    return this.http.get(`${this.API_URL}/companies`);
  }

  // Get all trainings
  getTrainings(): Observable<any> {
    return this.http.get(`${this.API_URL}/trainings`);
  }

  // Get certifications (if available)
  getCertifications(): Observable<any> {
    return this.http.get(`${this.API_URL}/certifications`);
  }

  // Get student overview (combined data)
  getStudentOverview(): Observable<any> {
    // Return mock data for now since there's no specific overview endpoint
    return new Observable(observer => {
      observer.next({
        profile: {
          name: 'John Doe',
          email: 'john.doe@example.com',
          course: 'Computer Engineering',
          batch: 2025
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
          }
        ]
      });
      observer.complete();
    });
  }
}