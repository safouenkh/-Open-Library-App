import { Routes } from '@angular/router';
import { BookList } from './components/book-list/book-list';
import { BookDetails } from './components/book-details/book-details';
import { WishList } from './components/wish-list/wish-list';

export const routes: Routes = [
	{ path: '', component: BookList },
	{ path: 'books/:id', component: BookDetails },
  { path: 'wishlist', component: WishList },
];
