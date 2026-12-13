import { Injectable, signal } from '@angular/core';

//this service makes it so compare checkboxes stay checked when a user leaves the dashboard and then returns
//would probably be a pain to go to the compare page and want to compare other trials so your return to the
//dashboard and none of the checkboxes are checked so you have to keep rechecking them every time

@Injectable({ providedIn: 'root' })
export class CompareSelectionService {
  readonly max = 3;

  //the ids of the checked trials. A set holds each id only once
  readonly ids = signal<Set<string>>(new Set());

  toggle(nctId: string): void {
    //make a copy first - the signal will only change when a new object is set
    const next = new Set(this.ids());
    if (next.has(nctId)) {
      next.delete(nctId);
    } else if (next.size < this.max) {
      next.add(nctId);
    }
    this.ids.set(next);
  }

  //drop any selected ids that are no longer on the users list - like if a trial was removed
  prune(validIds: string[]): void {
    const valid = new Set(validIds);
    this.ids.set(new Set([...this.ids()].filter((id) => valid.has(id))));
  }

  clear(): void {
    this.ids.set(new Set());
  }
}
