import {
  Component, inject, signal, OnDestroy
} from '@angular/core';

import {
  Subject,
  debounceTime,
  switchMap,
  Subscription,
  catchError,
  of
} from 'rxjs';

import { UserService, User } from '../user-service';

@Component({
  selector: 'app-user-search',
  imports: [],
  templateUrl: './user-search.html',
  styleUrl: './user-search.css'
})
export class UserSearch implements OnDestroy {

  userService = inject(UserService);

  searchSubject = new Subject<string>();

  user = signal<User | null>(null);

  subscription: Subscription;

  constructor() {

    this.subscription = this.searchSubject.pipe(

      debounceTime(500), // dont call the api until the user stops typing for 1 second

      switchMap(value => {

        console.log('Searching for:', value);

        if (value.trim() === '') {
          return of(null);
        }

        return this.userService.getUserById(
          Number(value)
        ).pipe(
          catchError(() => of(null))
        );

      })

    ).subscribe(data => {

      this.user.set(data);

      console.log('Received:', data);

    });

  }

  searchUser(value: string) {

    console.log('Typed:', value);

    this.searchSubject.next(value);

  }

  ngOnDestroy() {

    this.subscription.unsubscribe();

  }

}
