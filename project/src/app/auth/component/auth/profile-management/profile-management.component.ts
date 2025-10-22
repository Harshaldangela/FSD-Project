import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-management',
  standalone: false,
  templateUrl: './profile-management.component.html',
  styleUrls: ['./profile-management.component.css'],
})
export class ProfileManagementComponent implements OnInit {
  profileForm: FormGroup;
  isSubmitting = false;

  // Mock profile data
  profileData = {
    fullName: 'John Doe',
    email: 'john.doe@tcet.edu.in',
    phone: '+91 9876543210',
    enrollmentNo: 'TCET2020001',
    cgpa: 8.7,
    department: 'Computer Engineering',
    year: 'Final Year',
    address: '123 Main Street, Mumbai, Maharashtra 400001',
    skills: ['JavaScript', 'Python', 'Angular', 'React', 'Node.js'],
    resume: null as File | null
  };

  departments = [
    'Computer Engineering',
    'Information Technology',
    'Electronics & Telecommunication',
    'Mechanical Engineering',
    'Civil Engineering',
    'Electrical Engineering'
  ];

  years = [
    'First Year',
    'Second Year',
    'Third Year',
    'Final Year'
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.profileForm = this.fb.group({
      fullName: [this.profileData.fullName, [Validators.required, Validators.minLength(3)]],
      email: [this.profileData.email, [Validators.required, Validators.email]],
      phone: [this.profileData.phone, [Validators.required, Validators.pattern(/^\+91 \d{10}$/)]],
      enrollmentNo: [this.profileData.enrollmentNo, [Validators.required]],
      cgpa: [this.profileData.cgpa, [Validators.required, Validators.min(0), Validators.max(10)]],
      department: [this.profileData.department, [Validators.required]],
      year: [this.profileData.year, [Validators.required]],
      address: [this.profileData.address, [Validators.required]],
      skills: [this.profileData.skills.join(', '), [Validators.required]]
    });
  }

  ngOnInit(): void {
    // Initialize form with profile data
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      this.isSubmitting = true;
      
      // Simulate API call
      setTimeout(() => {
        console.log('Profile updated:', this.profileForm.value);
        this.isSubmitting = false;
        alert('Profile updated successfully!');
      }, 1500);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.profileForm.controls).forEach(key => {
        const control = this.profileForm.get(key);
        control?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    if (confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
      this.router.navigate(['/auth/student-dashboard']);
    }
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.profileData.resume = file;
      console.log('Resume selected:', file.name);
    }
  }

  removeSkill(skill: string): void {
    const skills = this.profileForm.get('skills')?.value.split(',').map((s: string) => s.trim());
    const updatedSkills = skills.filter((s: string) => s !== skill);
    this.profileForm.patchValue({ skills: updatedSkills.join(', ') });
  }

  addSkill(): void {
    const newSkill = prompt('Enter a new skill:');
    if (newSkill && newSkill.trim() !== '') {
      const currentSkills = this.profileForm.get('skills')?.value || '';
      const skillsArray = currentSkills ? currentSkills.split(',').map((s: string) => s.trim()) : [];
      if (!skillsArray.includes(newSkill.trim())) {
        skillsArray.push(newSkill.trim());
        this.profileForm.patchValue({ skills: skillsArray.join(', ') });
      }
    }
  }
}