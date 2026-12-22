import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { NotificationsService } from '../../notifications.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-notification-bell',
  imports: [RouterLink],
  templateUrl: './notification-bell.html',
  styleUrl: './notification-bell.css',
})
export class NotificationBell implements OnInit {
  service = inject(NotificationsService);
  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.service.refreshUnread(); //load number when bell appears
    //re check every minute for a new alert
    const timer = setInterval(() => this.service.refreshUnread(), 60_000);
    //stop the timer when the user logs out
    this.destroyRef.onDestroy(() => clearInterval(timer));
  }
}
