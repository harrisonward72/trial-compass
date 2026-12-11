import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudyService } from '../../study.service';
import { TrialDetail } from '../../study.model';
import { Location } from '@angular/common';
import { AuthService } from '../../core/auth.service';
import { SavedStudyService } from '../../saved-study.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-trial-detail',
  imports: [RouterLink],
  templateUrl: './trial-detail.html',
  styleUrl: './trial-detail.css',
})
export class TrialDetailPage implements OnInit {
  private route = inject(ActivatedRoute)
  private studyService = inject(StudyService);
  private location = inject(Location);
  private router = inject(Router);
  private auth = inject(AuthService);
  private savedService = inject(SavedStudyService);

  detail = signal<TrialDetail | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);
  isSaved = signal(false);
  saving = signal(false);
  saveMessage = signal<string | null>(null);
  showLoginPrompt = signal(false);
  isLoggedIn = () => this.auth.isAuthenticated();

  ngOnInit(): void {
    const nctId = this.route.snapshot.paramMap.get('nctId') ?? '';
    this.studyService.getTrialDetails(nctId).subscribe({
      next: (data) => {
        this.detail.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(
          err.status === 404 ? 'We could not find that trial' : 'An error occured please try again later'
        );
        this.loading.set(false);
      }
    });
    if(this.auth.isAuthenticated()) {
      this.savedService.list().subscribe({
        next: (list) => this.isSaved.set(list.some((s) => s.nctId === nctId)),
        error: () => {}
      })
    }
  }

  goBack(event: Event): void {
    event.preventDefault(); //prevents browser from navigating forward
    if(window.history.length > 1) {
      this.location.back();
    } else {
      //user opened the page directly and there is no history
      this.router.navigateByUrl('/search');
    }
  }

  saveTrial(d: TrialDetail): void {
    if(!this.auth.isAuthenticated()) {
      this.showLoginPrompt.set(true);
      return;
    }

    this.saving.set(true);
    this.saveMessage.set(null);

    this.savedService.save({nctId: d.nctId, title: d.title, lastKnownStatus: d.status})
    .subscribe({
      next: () => {
        this.isSaved.set(true);
        this.saving.set(false);
        this.saveMessage.set('Saved to your dashboard');
      },
      error: (err: HttpErrorResponse) => {
        this.saving.set(false);
        if(err.status === 409) {
          //409 means already saved
          this.isSaved.set(true);
          return;
        }
        this.saveMessage.set('We could not save this trial. Please try again later');
      },
    });
  }

  //----Display helpers----------------------------

  prettyStatus(value: string | null): string {
    if(!value) return 'Not listed';
    const text = value.replace(/_/g, ' ').toLowerCase();
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  prettyPhases(phases: string[] | null): string {
    if(!phases || phases.length === 0) return 'Not listed';
    return phases.map((p) => (p === 'N/A' ? 'Not Applicable' : p.replace('PHASE', 'Phase'))).join(' / ');
  }

  prettyDate(value: string | null): string {
    if(!value) return 'Not listed';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const [year, month, day] = value.split('-');
    if(!month) return year;
    const name = months[Number(month) -1];
    return day ? `${name} ${Number(day)}, ${year}` : `${name} ${year}`;
  }

  prettySex(value: string | null): string {
    if(!value) return 'Not listed';
    return this.prettyStatus(value);
  }

}
