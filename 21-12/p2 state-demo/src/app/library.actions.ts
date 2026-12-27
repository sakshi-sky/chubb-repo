import { createAction } from '@ngrx/store';

export const addBook = createAction('[Library] Add Book');

export const borrowBook = createAction('[Library] Borrow Book');

export const resetBooks = createAction('[Library] Reset Books');
