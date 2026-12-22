import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NotificationsService } from '../../notifications.service';
import { AppNotification } from '../../report.model';

@Component({
  selector: 'app-notifications',
  imports: [RouterLink, DatePipe],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications implements OnInit {
  private service = inject(NotificationsService);

  items = signal<AppNotification[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.service.list().subscribe({
      next: (list) => {
        this.items.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Could not load your notifications. Please try again');
      },
    });
  }

  //only mark one as read - automatically update without needing to reload the page
  markRead(n: AppNotification): void {
    if (n.read) return;

    this.service.markRead(n.id).subscribe({
      next: () => {
        //rebuild the list with just the one item marked read
        this.items.update((list) => list.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
      },
    });
  }

  markAllRead(): void {
    this.service.markAllRead().subscribe({
      next: () => {
        this.items.update((list) => list.map((x) => ({ ...x, read: true })));
      },
    });
  }

  //readable label for type badge
  typeLabel(type: AppNotification['type']): string {
    return type === 'STATUS_CHANGE' ? 'Status change' : 'New Trial';
  }

  hasUnread(): boolean {
    return this.items().some((n) => !n.read);
  }
}
