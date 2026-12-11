
  //----Display helpers----------------------------

  export function prettyStatus(value: string | null): string {
    if(!value) return 'Not listed';
    const text = value.replace(/_/g, ' ').toLowerCase();
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  export function prettyPhases(phases: string[] | null): string {
    if(!phases || phases.length === 0) return 'Not listed';
    return phases.map((p) => (p === 'N/A' ? 'Not Applicable' : p.replace('PHASE', 'Phase'))).join(' / ');
  }

  export function prettyDate(value: string | null): string {
    if(!value) return 'Not listed';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const [year, month, day] = value.split('-');
    if(!month) return year;
    const name = months[Number(month) -1];
    return day ? `${name} ${Number(day)}, ${year}` : `${name} ${year}`;
  }

  export function prettySex(value: string | null): string {
    if(!value) return 'Not listed';
    return prettyStatus(value);
  }

// A plain-language reminder of what each trial phase generally means.
// These are the standard definitions; each trial's own listing is what counts.
export function phaseMeaning(phases: string[] | null | undefined): string | null {
  if (!phases || phases.length === 0) return null;
  const meanings: Record<string, string> = {
    EARLY_PHASE1: 'Very early testing in a small group, mainly to learn how the treatment behaves in the body.',
    PHASE1: 'Early testing in a small group, mainly to check safety and the right dose.',
    PHASE2: 'Testing in a larger group to see whether the treatment works and to keep watching for side effects.',
    PHASE3: 'Testing in a large group, often comparing the new treatment with the current standard treatment.',
    PHASE4: 'Testing after a treatment is already approved, to learn more about its long-term use.',
  };
  const lines = phases.map((p) => meanings[p]).filter((m) => !!m);
  return lines.length ? lines.join(' ') : null;
}