import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons/faMagnifyingGlass';
import { SearchStateService } from '../../service/search-state.service';

@Component({
  selector: 'app-search-bar',
  imports: [FontAwesomeModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  faMagnifyingGlass = faMagnifyingGlass;

  private readonly searchState = inject(SearchStateService);

  title = '';
  year = '';

  onTitleInput(event: Event): void {
    this.title = (event.target as HTMLInputElement).value ?? '';
    this.searchState.setTitle(this.title);
  }

  onYearInput(event: Event): void {
    this.year = (event.target as HTMLInputElement).value ?? '';
    this.searchState.setYear(this.year);
  }

  onReset(): void {
    this.title = '';
    this.year = '';
    this.searchState.setTitle('');
    this.searchState.setYear('');
  }
}
