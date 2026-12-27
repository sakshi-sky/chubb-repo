import { TestBed } from '@angular/core/testing';
import { provideStore } from '@ngrx/store';
import { App } from './app';
import { libraryReducer } from './library.reducer';

describe('App with the NgRx store', () => {

  it('should update both counters when a book is borrowed from one', () => {

    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideStore({ books: libraryReducer })]
    });

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const counts = () =>
      Array.from(page.querySelectorAll('app-library h2'), h => h.textContent!.trim());

    expect(counts()).toEqual(['Available Books: 50', 'Available Books: 50']);

    page.querySelectorAll<HTMLButtonElement>('app-library button')[1].click(); // Borrow Book in Counter 1
    fixture.detectChanges();

    expect(counts()).toEqual(['Available Books: 49', 'Available Books: 49']);

  });

});
