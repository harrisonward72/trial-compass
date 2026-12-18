import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';
import { NotificationSettings, updatePreferencesRequest } from './report.model';

@Injectable({ providedIn: 'root' })
export class NotificationSettingsService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/notification-settings`;

  //get - load the settings - server creates default settings on first vists
  get(): Observable<NotificationSettings> {
    return this.http.get<NotificationSettings>(this.baseUrl);
  }

  //put - save the three changes - server replies with updated changes
  updatePreferences(request: updatePreferencesRequest): Observable<NotificationSettings> {
    return this.http.put<NotificationSettings>(this.baseUrl, request);
  }

  //post - follow a new condition also replies with update settings
  addCondition(term: string, recruitingOnly: boolean): Observable<NotificationSettings> {
    return this.http.post<NotificationSettings>(`${this.baseUrl}/conditions`, {
      term,
      recruitingOnly,
    });
  }

  //delete - replies with updated settings
  removeCondition(id: number): Observable<NotificationSettings> {
    return this.http.delete<NotificationSettings>(`${this.baseUrl}/conditions/${id}`);
  }
}
