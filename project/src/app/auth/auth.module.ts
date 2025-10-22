import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthRoutingModule } from './auth-routing.module';
import { LoginComponent } from './component/auth/login/login.component';
import { SloginComponent } from './component/auth/slogin/slogin.component';
import { provideHttpClient } from '@angular/common/http';
import { AuthService } from './services/auth.service';
import { TloginComponent } from './component/auth/tlogin/tlogin.component';
import { StudentSignupComponent } from './component/auth/student-signup/student-signup.component';
import { StudentDashboardComponent } from './component/auth/student-dashboard/student-dashboard.component';
import { TeacherDashboardComponent } from './component/auth/teacher-dashboard/teacher-dashboard.component';
// Using the new path mapping
import { CompanyListingComponent } from '@components/auth/company-listing/company-listing.component';
import { ProfileManagementComponent } from './component/auth/profile-management/profile-management.component';
import { NotificationSystemComponent } from './component/auth/notification-system/notification-system.component';
import { ApplicationTrackingComponent } from './component/auth/application-tracking/application-tracking.component';
import { TeacherSignupComponent } from './component/auth/teacher-signup/teacher-signup.component';
import { RegisterComponent } from './component/auth/register/register.component';

@NgModule({
  declarations: [
    LoginComponent,
    SloginComponent,
    TloginComponent,
    StudentSignupComponent,
    TeacherSignupComponent,
    RegisterComponent,
    StudentDashboardComponent,
    TeacherDashboardComponent,
    CompanyListingComponent,
    ProfileManagementComponent,
    NotificationSystemComponent,
    ApplicationTrackingComponent,
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    FormsModule, // For template-driven forms (ngModel)
    ReactiveFormsModule, // For reactive forms
  ],
  providers: [provideHttpClient(), AuthService],
})
export class AuthModule {}