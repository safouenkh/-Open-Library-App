import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BookService } from '../../service/book-service';
import { WishlistService } from '../../service/wishlist.service';
import { Book } from '../../interfaces/book';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css',
})
export class BookDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);
  private wishlistService = inject(WishlistService);
  private location = inject(Location);

  bookId = '';
  book: any = null;
  private initialYear: number | null = null;

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id') ?? '';
    const yearParam = this.route.snapshot.queryParamMap.get('year');
    this.initialYear = yearParam ? Number(yearParam) : null;
    if (this.bookId) {
      this.bookService.getBookById(this.bookId).subscribe((data) => {
        this.book = data;
      });
    }
  }

  getCoverUrl(): string {
    if (!this.book) {
      return '';
    }
    const coverId =
      (this.book.covers && this.book.covers[0]) || this.book.cover_id;
    if (!coverId) {
      return 'https://via.placeholder.com/200x300?text=No+Cover';
    }
    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  }

  getYear(): string {
    if (!this.book) {
      return '';
    }
    let workYear: number | null = null;
    if (this.book.first_publish_year) {
      workYear = Number(this.book.first_publish_year);
    } else if (this.book.first_publish_date) {
      const match = /^(\d{4})/.exec(this.book.first_publish_date as string);
      workYear = match ? Number(match[1]) : null;
    }

    const candidates = [workYear, this.initialYear].filter(
      (y): y is number => typeof y === 'number' && !Number.isNaN(y)
    );
    if (candidates.length === 0) {
      return 'Année inconnue';
    }
    const minYear = Math.min(...candidates);
    return minYear.toString();
  }

  getDescription(): string {
    if (!this.book || !this.book.description) {
      return 'Aucune description disponible pour ce livre.';
    }
    if (typeof this.book.description === 'string') {
      return this.book.description;
    }
    return this.book.description.value ?? 'Aucune description disponible pour ce livre.';
  }

  isInWishlist(): boolean {
    if (!this.book || !this.book.key) {
      return false;
    }
    return this.wishlistService.isInWishlist(this.book.key as string);
  }

  toggleWishlist(): void {
    if (!this.book) {
      return;
    }
    const coverId =
      (this.book.covers && this.book.covers[0]) || this.book.cover_id || 0;
    const yearValue =
      typeof this.book.first_publish_year === 'number'
        ? this.book.first_publish_year
        : this.initialYear ?? 0;
    const bookForWishlist: Book = {
      key: this.book.key as string,
      title: this.book.title as string,
      edition_count: 0,
      cover_id: coverId,
      first_publish_year: yearValue,
      subtitle: this.book.subtitle ?? '',
      description:
        typeof this.book.description === 'string'
          ? this.book.description
          : this.book.description?.value ?? '',
    };
    this.wishlistService.toggle(bookForWishlist);
  }

  goBack(): void {
    this.location.back();
  }
}
