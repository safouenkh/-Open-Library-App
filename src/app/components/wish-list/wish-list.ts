import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../service/wishlist.service';

@Component({
  selector: 'app-wish-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wish-list.html',
  styleUrl: './wish-list.css',
})
export class WishList {
  private readonly wishlistService = inject(WishlistService);

  items$ = this.wishlistService.items$;

  getCoverUrl(coverId?: number): string {
    if (!coverId) {
      return 'https://via.placeholder.com/180x260.png?text=No+Cover';
    }
    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  }

  getWorkId(key: string): string {
    const parts = key.split('/');
    return parts[parts.length - 1] || key;
  }

  remove(key: string): void {
    this.wishlistService.remove(key);
  }
}
