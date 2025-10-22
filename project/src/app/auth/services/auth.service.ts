import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// Interface for login response (unchanged)
interface LoginResponse {
  success: boolean;
  token?: string;
  user?: {
    id: string;
    role: string;
    name?: string;
    subject?: string;
  };
  error?: string;
}

// Interface for signup request data (removed role field)
interface SignupRequest {
  username: string;
  name: string;
  email: string;
  password: string;
  contact: string;
  batch?: number; // Optional for student signup
  course?: string; // Optional for student signup
  subject?: string; // Optional for teacher signup
}

// Interface for API response (slightly modified to match signup needs)
interface ApiResponse {
  success: boolean;
  message?: string;
  error?: string;
  token?: string;
  user?: {
    id: string;
    name: string;
    role: 'student' | 'teacher';
  };
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = '/api';

  constructor(private http: HttpClient) {}

  studentLogin(credentials: {
    username: string;
    password: string;
  }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/slogin`, credentials);
  }

  teacherLogin(credentials: {
    username: string;
    password: string;
  }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/tlogin`, credentials);
  }

  // New signup method for students
  studentSignup(signupData: {
    username: string;
    name: string;
    email: string;
    password: string;
    contact: string;
    batch: number;
    course: string;
  }): Observable<ApiResponse> {
    // Don't include role in the payload since the endpoint determines the role
    const payload: SignupRequest = {
      ...signupData
    };
    return this.http.post<ApiResponse>(
      `${this.API_URL}/ssignup`, // Student signup endpoint
      payload
    );
  }

  // Placeholder for faculty/teacher signup (for future use)
  teacherSignup(signupData: {
    username: string;
    name: string;
    email: string;
    password: string;
    contact: string;
    subject: string;
  }): Observable<ApiResponse> {
    // Don't include role in the payload since the endpoint determines the role
    const payload: SignupRequest = {
      ...signupData
    };
    return this.http.post<ApiResponse>(
      `${this.API_URL}/tsignup`, // Teacher signup endpoint
      payload
    );
  }

  // Method to store user data in localStorage after successful login
  storeUserData(response: LoginResponse): void {
    if (response.success && response.user) {
      localStorage.setItem('currentUser', JSON.stringify(response.user));
      if (response.token) {
        localStorage.setItem('token', response.token);
      }
    }
  }

  // Method to get current user data from localStorage
  getCurrentUser(): any {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  // Method to clear user data from localStorage (logout)
  clearUserData(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
  }
}