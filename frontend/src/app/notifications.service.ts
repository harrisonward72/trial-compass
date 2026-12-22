import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../environments/environment';
import { Observable, tap } from 'rxjs';
import { AppNotification } from './report.model';

@Injectable({ providedIn: 'root' })
export class NotificationsService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/notifications`;

  unreadCount = signal(0); //current unread notifications count

  list(): Observable<AppNotification[]> {
    return this.http.get<AppNotification[]>(this.baseUrl);
  }

  //get the current unread number from the server and store it in the signal
  refreshUnread(): void {
    this.http.get<{ count: number }>(`${this.baseUrl}/unread-count`).subscribe({
      next: (r) => this.unreadCount.set(r.count),
      error: () => {},
    });
  }

  //refresh after marking read so the number will immediately update
  markRead(id: number): Observable<void> {
    return this.http
      .post<void>(`${this.baseUrl}/${id}/read`, {})
      .pipe(tap(() => this.refreshUnread()));
  }

  markAllRead(): Observable<void> {
    return this.http
      .post<void>(`${this.baseUrl}/read-all`, {})
      .pipe(tap(() => this.refreshUnread()));
  }
}
