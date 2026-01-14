import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SearchStateService {
  private readonly titleSubject = new BehaviorSubject<string>('');
  private readonly yearSubject = new BehaviorSubject<string>('');

  readonly title$ = this.titleSubject.asObservable();
  readonly year$ = this.yearSubject.asObservable();

  setTitle(title: string): void {
    this.titleSubject.next(title);
  }

  setYear(year: string): void {
    this.yearSubject.next(year);
  }
}
