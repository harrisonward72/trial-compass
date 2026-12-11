import { Component, inject, OnInit, signal } from '@angular/core';
import { TrialDetail } from '../../study.model';
import { SavedStudy } from '../../saved-study.model';
import { Note } from '../../note.model';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { StudyService } from '../../study.service';
import { SavedStudyService } from '../../saved-study.service';
import { NoteService } from '../../note.service';
import { phaseMeaning, prettyDate, prettyPhases, prettyStatus } from '../../core/format';
import { map, switchMap, forkJoin, of } from 'rxjs';

// what the brief needs gathered in an object
interface BriefData {
  detail: TrialDetail;
  mine: SavedStudy | null; //null if a trial isn't saved
  notes: Note[];
}

@Component({
  selector: 'app-brief',
  imports: [RouterLink, DatePipe],
  templateUrl: './brief.html',
  styleUrl: './brief.css',
})
export class Brief implements OnInit{
  private route = inject(ActivatedRoute);
  private studyService = inject(StudyService);
  private savedService = inject(SavedStudyService);
  private noteService = inject(NoteService);

  data = signal<BriefData | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);
  today = new Date();

  //helpers from format.ts
  prettyDate = prettyDate;
  prettyStatus = prettyStatus;
  prettyPhases = prettyPhases;
  phaseMeaning = phaseMeaning;

  //starter question to stimulate a users thoughts
  questions = [
    'Based on my medical history, am I a good candidate for this trial?',
    'What are the potential benefits and risks of participating in this trial?',
    'How will participating in this trial affect my daily life and routine?',
    'Are there any alternative treatments or trials that I should consider?',
    'What is the process for enrolling in this trial, and what are the next steps?',
    'What happens to my regular care if I participate in this trial?',
  ]

  ngOnInit(): void {
    const nctId = this.route.snapshot.paramMap.get('nctId') ?? '';
    //fetch the trial details and the users saved list at the same time
    forkJoin({
      detail: this.studyService.getTrialDetails(nctId),
      saved: this.savedService.list(),
    })
      .pipe(
        //once we know which saved record is this trial, fetch ITS notes.
        // switchMap = "when the first step finishes, start the next one".
        switchMap(({ detail, saved }) => {
          const mine = saved.find((s) => s.nctId === nctId) ?? null;
          if (!mine) {
            // Not saved, so there are no notes. of(...) makes an instant result.
            return of<BriefData>({ detail, mine: null, notes: [] });
          }
          return this.noteService.list(mine.id).pipe(          
            map((notes) => ({ detail, mine, notes }) as BriefData)
          );
        })
      )
      .subscribe({
        next: (data) => {
          this.data.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('We could not load the trial details. Please try again later.');
          this.loading.set(false);
        },
      });
    }

    print(): void {
      window.print();
    }
}
