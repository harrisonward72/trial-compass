import { Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificationSettingsService } from '../../notification-settings.service';
import { NotificationSettings } from '../../report.model';
import { HttpErrorResponse } from '@angular/common/http';

//the three setting names
type PrefField = 'emailEnabled' | 'notifyStatusChange' | 'notifyNewTrials';

@Component({
  selector: 'app-settings',
  imports: [ReactiveFormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private service = inject(NotificationSettingsService);

  settings = signal<NotificationSettings | null>(null);
  loading = signal(true);
  saving = signal(false);
  errorMessage = signal<string | null>(null);

  //follow a condition form
  conditionForm = this.fb.group({
    term: [
      '',
      [
        Validators.required,
        Validators.maxLength(200),
        Validators.pattern(/^[\p{L}0-9 ,.'()\/&+-]+$/u),
      ],
    ],
    recruitingOnly: [true],
  });

  //settings load on page load
  ngOnInit(): void {
    this.service.get().subscribe({
      next: (s) => {
        this.settings.set(s);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage.set(this.messageFrom(err));
        this.loading.set(false);
      },
    });
  }

  //toggle settings
  toggle(field: PrefField, event: Event): void {
    const current = this.settings();
    if (!current) return;

    const checkbox = event.target as HTMLInputElement;

    //start with current values then override the one that was changed
    const request = {
      emailEnabled: current.emailEnabled,
      notifyStatusChange: current.notifyStatusChange,
      notifyNewTrials: current.notifyNewTrials,
      [field]: checkbox.checked,
    };

    this.saving.set(true);
    this.errorMessage.set(null);

    this.service.updatePreferences(request).subscribe({
      next: (s) => {
        this.settings.set(s);
        this.saving.set(false);
      },
      error: (err: HttpErrorResponse) => {
        //put the checkboxes back how they were if the save failed
        checkbox.checked = !checkbox.checked;
        this.saving.set(false);
        this.errorMessage.set(this.messageFrom(err));
      },
    });
  }

  addCondition(): void {
    if (this.conditionForm.invalid) {
      this.conditionForm.markAllAsTouched(); //show every error
      return;
    }

    const { term, recruitingOnly } = this.conditionForm.getRawValue();

    this.saving.set(true);
    this.errorMessage.set(null);

    this.service.addCondition(term.trim(), recruitingOnly).subscribe({
      next: (s) => {
        this.settings.set(s); //list now includes the new condition
        this.conditionForm.reset({ term: '', recruitingOnly: true }); //clear the form upon submit
        this.saving.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.saving.set(false);
        this.errorMessage.set(this.messageFrom(err));
      },
    });
  }

  removeCondition(id: number): void {
    this.saving.set(true);
    this.errorMessage.set(null);

    this.service.removeCondition(id).subscribe({
      next: (s) => {
        this.settings.set(s);
        this.saving.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.saving.set(false);
        this.errorMessage.set(this.messageFrom(err));
      },
    });
  }

  //friendly text for 'term' field when there is an error
  termError(): string | null {
    const c = this.conditionForm.controls.term;
    if (!c.invalid || !(c.touched || c.dirty)) return null;
    if (c.errors?.['required']) return 'Enter a condition';
    if (c.errors?.['maxLength']) return 'There must be less than 200 characters';
    return 'Use letters, numbers and ordinary punctuation only.';
  }

  //Turns the servers error reply into readable text
  private messageFrom(err: HttpErrorResponse): string {
    const fieldErrors = err.error?.errors as Record<string, string> | undefined;
    if (fieldErrors) return Object.values(fieldErrors).join(' ');
    if (typeof err.error?.message === 'string') return err.error.message;
    return 'Something went wrong. Please try again';
  }
}
