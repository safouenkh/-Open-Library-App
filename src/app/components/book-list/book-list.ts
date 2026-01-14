import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService } from '../../service/book-service';
import { SearchStateService } from '../../service/search-state.service';
import { Book } from '../../interfaces/book';
import { WishlistService } from '../../service/wishlist.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit {

  private bookService = inject(BookService);
  private searchState = inject(SearchStateService);
  private wishlistService = inject(WishlistService);

  private allBooks: Book[] = [];
  booksList: Book[] = [];

  private titleFilter = '';
  private yearFilter = '';

  ngOnInit(): void {
    this.bookService.getBooksList().subscribe((data) => {
      this.allBooks = data.works ?? [];
      this.applyFilters();
    });

    this.searchState.title$.subscribe((title) => {
      this.titleFilter = title;
      this.applyFilters();
    });

    this.searchState.year$.subscribe((year) => {
      this.yearFilter = year;
      this.applyFilters();
    });
  }

  getCoverUrl(coverId: number | undefined): string {
    if (!coverId) {
      return 'https://via.placeholder.com/128x193?text=No+Cover';
    }
    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  }

  getWorkId(key: string): string {
    if (!key) {
      return '';
    }
    const parts = key.split('/');
    return parts[parts.length - 1] || key;
  }

  isInWishlist(book: Book): boolean {
    return this.wishlistService.isInWishlist(book.key);
  }

  toggleWishlist(book: Book, event: MouseEvent): void {
    event.stopPropagation();
    this.wishlistService.toggle(book);
  }

  private applyFilters(): void {
    let result = this.bookService.searchByTitle(this.allBooks, this.titleFilter);
    const term = this.yearFilter.trim();
    if (term && /^\d+$/.test(term)) {
      result = result.filter((book) =>
        book.first_publish_year?.toString().startsWith(term)
      );
    }
    this.booksList = result;
  }
}
