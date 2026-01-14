import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Book } from '../interfaces/book';

export interface WishlistItem {
  key: string;
  title: string;
  cover_id?: number;
  first_publish_year?: number;
}

const STORAGE_KEY = 'open-library-wishlist';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  private readonly itemsSubject = new BehaviorSubject<WishlistItem[]>(
    this.loadFromStorage()
  );

  readonly items$ = this.itemsSubject.asObservable();

  private loadFromStorage(): WishlistItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw) as WishlistItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: WishlistItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
    }
  }

  getItemsSnapshot(): WishlistItem[] {
    return this.itemsSubject.value;
  }

  isInWishlist(key: string): boolean {
    return this.itemsSubject.value.some((item) => item.key === key);
  }

  add(book: Book): void {
    if (this.isInWishlist(book.key)) {
      return;
    }
    const item: WishlistItem = {
      key: book.key,
      title: book.title,
      cover_id: book.cover_id,
      first_publish_year: book.first_publish_year,
    };
    const updated = [...this.itemsSubject.value, item];
    this.itemsSubject.next(updated);
    this.saveToStorage(updated);
  }

  remove(key: string): void {
    const updated = this.itemsSubject.value.filter((item) => item.key !== key);
    this.itemsSubject.next(updated);
    this.saveToStorage(updated);
  }

  toggle(book: Book): void {
    if (this.isInWishlist(book.key)) {
      this.remove(book.key);
    } else {
      this.add(book);
    }
  }
}
