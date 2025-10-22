import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notification-system',
  standalone: false,
  templateUrl: './notification-system.component.html',
  styleUrls: ['./notification-system.component.css'],
})
export class NotificationSystemComponent implements OnInit {
  notifications = [
    {
      id: 1,
      title: 'Campus Placement Drive',
      message: 'The annual campus placement drive will begin on November 1st, 2025. All final year students are requested to register.',
      type: 'info',
      date: '2025-10-15',
      time: '10:30 AM',
      read: false,
      priority: 'high'
    },
    {
      id: 2,
      title: 'Internship Application Deadline',
      message: 'The deadline for summer internship applications is approaching. Apply before October 31st, 2025.',
      type: 'warning',
      date: '2025-10-10',
      time: '2:15 PM',
      read: false,
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Resume Workshop',
      message: 'A resume writing workshop will be conducted on October 25th, 2025 at 3:00 PM in the main auditorium.',
      type: 'event',
      date: '2025-10-05',
      time: '9:45 AM',
      read: true,
      priority: 'low'
    },
    {
      id: 4,
      title: 'New Company Registration',
      message: 'Microsoft has registered for campus placements. Pre-placement talk scheduled for November 5th, 2025.',
      type: 'success',
      date: '2025-10-01',
      time: '4:20 PM',
      read: false,
      priority: 'high'
    },
    {
      id: 5,
      title: 'Training Program Update',
      message: 'The Advanced JavaScript training program has been updated with new modules. Enrolled students can access the content.',
      type: 'info',
      date: '2025-09-28',
      time: '11:30 AM',
      read: true,
      priority: 'medium'
    },
    {
      id: 6,
      title: 'Application Status Update',
      message: 'Your application for the Software Engineer position at Google has been shortlisted for the next round.',
      type: 'success',
      date: '2025-09-25',
      time: '3:15 PM',
      read: false,
      priority: 'high'
    }
  ];

  filteredNotifications = [...this.notifications];
  filterType = 'all';
  searchTerm = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredNotifications = this.notifications.filter(notification => {
      const matchesSearch = notification.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           notification.message.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesType = this.filterType === 'all' || notification.type === this.filterType;
      
      return matchesSearch && matchesType;
    });

    // Sort by date (newest first)
    this.filteredNotifications.sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }

  markAsRead(notificationId: number): void {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      this.applyFilters();
    }
  }

  markAllAsRead(): void {
    this.notifications.forEach(notification => {
      notification.read = true;
    });
    this.applyFilters();
  }

  deleteNotification(notificationId: number): void {
    if (confirm('Are you sure you want to delete this notification?')) {
      this.notifications = this.notifications.filter(n => n.id !== notificationId);
      this.applyFilters();
    }
  }

  getUnreadCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  getTypeIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'info': 'fas fa-info-circle',
      'warning': 'fas fa-exclamation-triangle',
      'success': 'fas fa-check-circle',
      'event': 'fas fa-calendar-alt'
    };
    return icons[type] || 'fas fa-bell';
  }

  getTypeClass(type: string): string {
    return `notification-${type}`;
  }
}