import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './component/auth/login/login.component';
import { TloginComponent } from './component/auth/tlogin/tlogin.component';
import { SloginComponent } from './component/auth/slogin/slogin.component';
import { StudentSignupComponent } from './component/auth/student-signup/student-signup.component';
import { StudentDashboardComponent } from './component/auth/student-dashboard/student-dashboard.component';
import { TeacherDashboardComponent } from './component/auth/teacher-dashboard/teacher-dashboard.component';
// Fixed the import path to match the actual file structure
import { CompanyListingComponent } from './component/auth/company-listing/company-listing.component';
import { ProfileManagementComponent } from './component/auth/profile-management/profile-management.component';
import { NotificationSystemComponent } from './component/auth/notification-system/notification-system.component';
import { ApplicationTrackingComponent } from './component/auth/application-tracking/application-tracking.component';
import { TeacherSignupComponent } from './component/auth/teacher-signup/teacher-signup.component';
import { RegisterComponent } from './component/auth/register/register.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent }, // Unified register page
  { path: 'slogin', component: SloginComponent },
  { path: 'tlogin', component: TloginComponent },
  { path: 'student-signup', component: StudentSignupComponent },
  { path: 'teacher-signup', component: TeacherSignupComponent },
  { path: 'student-dashboard', component: StudentDashboardComponent },
  { path: 'teacher-dashboard', component: TeacherDashboardComponent },
  { path: 'companies', component: CompanyListingComponent },
  { path: 'profile', component: ProfileManagementComponent },
  { path: 'notifications', component: NotificationSystemComponent },
  { path: 'applications', component: ApplicationTrackingComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}