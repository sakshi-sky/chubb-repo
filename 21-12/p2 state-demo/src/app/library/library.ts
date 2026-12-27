import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';

import {
  addBook,
  borrowBook,
  resetBooks
} from '../library.actions';

@Component({
  selector: 'app-library',
  imports: [],
  templateUrl: './library.html',
  styleUrl: './library.css'
})
export class Library {

  store: Store<{ books: number }> = inject(Store);

  books = this.store.selectSignal(state => state.books);

  add() {
    this.store.dispatch(addBook());
  }

  borrow() {
    this.store.dispatch(borrowBook());
  }

  reset() {
    this.store.dispatch(resetBooks());
  }

}
