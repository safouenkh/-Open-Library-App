import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { WishlistService } from '../../service/wishlist.service';

@Component({
  selector: 'app-head-bar',
	standalone: true,
	imports: [RouterLink, AsyncPipe],
  templateUrl: './head-bar.html',
  styleUrl: './head-bar.css',
})
export class HeadBar {
  private readonly wishlistService = inject(WishlistService);

  readonly wishlistCount$ = this.wishlistService.items$.pipe(
    map((items) => items.length)
  );
}
