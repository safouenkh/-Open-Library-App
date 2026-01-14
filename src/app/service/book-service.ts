import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../interfaces/book';

@Injectable({
  providedIn: 'root',
})
export class BookService {

  httpclient = inject(HttpClient);

  private readonly baseUrl = 'https://openlibrary.org/subjects/computers.json';

  getBooks(): Observable<any> {
    return this.httpclient.get<any>(this.baseUrl);
  }

  getBooksList(): Observable<any> {
    return this.httpclient.get<any>(this.baseUrl);
  }

  getBookById(id: string): Observable<any> {
    const url = `https://openlibrary.org/works/${id}.json`;
    return this.httpclient.get<any>(url);
  }
 
  searchByTitle(books: Book[], title: string): Book[] {
    const term = title.toLowerCase().trim();
    if (!term) {
      return books;
    }
    return books.filter(book =>
      book.title?.toLowerCase().includes(term)
    );
  }

  searchByYear(books: Book[], year: number): Book[] {
    if (!year) {
      return books;
    }
    return books.filter(book => book.first_publish_year === year);
  }
  
}
