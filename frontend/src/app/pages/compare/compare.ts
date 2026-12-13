import { TrialDetail } from './../../study.model';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudyService } from '../../study.service';
import { catchError, forkJoin, of } from 'rxjs';
import { prettyDate, prettyPhases, prettyStatus } from '../../core/format';

interface CompareRow {
  label: string;
  get: (d: TrialDetail) => string;
}

@Component({
  selector: 'app-compare',
  imports: [RouterLink],
  templateUrl: './compare.html',
  styleUrl: './compare.css',
})
export class ComparePage implements OnInit {
  private route = inject(ActivatedRoute);
  private studyService = inject(StudyService);

  trials = signal<TrialDetail[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  missing = signal<string[]>([]); //ids that couldn't be loaded
  onlyDifferences = signal(false); //if a user only wants to see differences
  makingPdf = signal(false);

  //rows of the table - if a new field is to be added later just update this code
  private rows: CompareRow[] = [
    { label: 'Status', get: (d) => prettyStatus(d.status) },
    { label: 'Phase', get: (d) => prettyPhases(d.phases) },
    { label: 'Study Type', get: (d) => prettyStatus(d.studyType) },
    { label: 'Starts', get: (d) => prettyDate(d.startDate) },
    { label: 'Main part ends', get: (d) => prettyDate(d.primaryCompletiondate) },
    { label: 'People enrolling', get: (d) => (d.enrollment ?? 'Not listed').toString() },
    { label: 'Run by', get: (d) => d.sponsor ?? 'Not listed' },
    {
      label: 'Ages',
      get: (d) =>
        `${d.eligibility.minumimAge ?? 'No minumim'} to ${d.eligibility.maximumAge ?? 'No maximum'}`,
    },
    { label: 'Gender', get: (d) => prettyStatus(d.eligibility.sex) },
    {
      label: 'Healthy Volunteers',
      get: (d) =>
        d.eligibility.healthyVolunteers === null
          ? 'Not listed'
          : d.eligibility.healthyVolunteers
            ? 'Yes'
            : 'No',
    },
    {
      label: 'What is being tested',
      get: (d) =>
        d.interventions
          .map((i) => i.name)
          .filter((n) => !!n)
          .join(', ') || 'Not listed',
    },
    { label: 'Number of sites', get: (d) => String(d.locationCount) },
    {
      label: 'Study Contact',
      get: (d) => {
        const c = d.contacts[0];
        if (!c) return 'Not listed';
        return [c.name, c.phone, c.email].filter((x) => !!x).join(' · ') || 'Not listed';
      },
    },
  ];

  //turns the row definitions plus loaded trials into tables rows - computed() reruns automatically when trials() or onlyDifferences() changes
  tableRows = computed(() => {
    const trials = this.trials();
    const built = this.rows.map((row) => {
      const values = trials.map((t) => row.get(t));
      //A row is 'different' when not all its values are the same
      const differs = new Set(values).size > 1;
      return { label: row.label, values, differs };
    });
    return this.onlyDifferences() ? built.filter((r) => r.differs) : built;
  });

  ngOnInit(): void {
    const raw = this.route.snapshot.queryParamMap.get('ids') ?? '';

    //clean the list - split on the commas - keep only valid ids - drop repeats - only 3 max
    const ids = [...new Set(raw.split(',').map((s) => s.trim().toUpperCase()))]
      .filter((id) => /^NCT\d{8}$/.test(id))
      .slice(0, 3);

    if (ids.length < 2) {
      this.error.set('Pick at least two trials on your dashboard to compare them');
      this.loading.set(false);
      return;
    }

    //fetch every trial at once - catchError turns a failed trial into a null value instead of cancelling all the others
    forkJoin(
      ids.map((id) => this.studyService.getTrialDetails(id).pipe(catchError(() => of(null)))),
    ).subscribe((results) => {
      this.trials.set(results.filter((r): r is TrialDetail => r !== null));
      this.missing.set(ids.filter((_, i) => results[i] === null));
      if (this.trials().length < 2) {
        this.error.set(
          'We could not load enough trials to compare. Please check more trials or try again later',
        );
      }
      this.loading.set(false);
    });
  }

  print(): void {
    window.print();
  }

  async downloadPdf(): Promise<void> {
    this.makingPdf.set(true);
    try {
      //dynamically imports the pdf libraries so they don't slow the app down if someone doesn't need them
      const { jsPDF } = await import('jspdf');
      const autoTable = (await import('jspdf-autotable')).default;

      const trials = this.trials();
      const rows = this.tableRows();

      const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'letter' });

      doc.setFontSize(16);
      doc.text('Trial comparison', 14, 16);
      doc.setFontSize(9);
      doc.text(`Prepared ${new Date().toLocaleDateString()} * Trial Compass`, 14, 22);

      //header - empty first cell then one cell per trial
      const head = [['', ...trials.map((t) => `${t.title}\n${t.nctId}`)]];

      const body = [
        ...rows.map((r) => [r.label, ...r.values]),
        ['Official Listing', ...trials.map((t) => t.studyUrl)],
      ];

      autoTable(doc, {
        head,
        body,
        startY: 28,
        styles: { fontSize: 9, cellPadding: 2, valign: 'top' },
        headStyles: { fillColor: [31, 78, 121] },
        columnStyles: { 0: { cellWidth: 38, fontStyle: 'bold' } },
        //rows that differ get the same highlight feature
        didParseCell: (data) => {
          if (data.section === 'body' && rows[data.row.index]?.differs) {
            data.cell.styles.fillColor = [255, 248, 225];
          }
        },
        //Repeated on every page
        didDrawPage: () => {
          doc.setFontSize(8);
          doc.text(
            'Information comes from ClinicalTrials.gov and is not medical advise, always talk to your doctor before making any medical decisions',
            14,
            doc.internal.pageSize.getHeight() - 8,
          );
        },
      });

      doc.save(`trial-comparison-${trials.map((t) => t.nctId).join('-')}.pdf`);
    } catch {
      this.error.set('We could not create the PDF. Try print, then chose "Save as a PDF"');
    } finally {
      this.makingPdf.set(false);
    }
  }
}
