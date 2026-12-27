import { createReducer, on } from '@ngrx/store';

import {
  addBook,
  borrowBook,
  resetBooks
} from './library.actions';

export const initialState = 50;

export const libraryReducer = createReducer(

  initialState,

  on(addBook, state => state + 1),

  on(borrowBook, state => Math.max(0, state - 1)),

  on(resetBooks, state => initialState)

);
