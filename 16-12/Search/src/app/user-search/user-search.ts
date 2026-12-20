
import {
  Component, inject, signal, OnDestroy
} from '@angular/core';

import {
  Subject, debounceTime, switchMap,
  Subscription, catchError, EMPTY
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

      debounceTime(500),

      switchMap(id => {

        if (!id || !Number.isInteger(Number(id)) || Number(id) < 1) {
          this.user.set(null);
          return EMPTY;
        }

        return this.userService.getUserById(Number(id)).pipe(
          catchError(err => {
            console.log('API Error:', err);
            this.user.set(null);
            return EMPTY;
          })
        );

      })

    ).subscribe(data => {

      this.user.set(data);

      console.log('Received:', data);

    });

  }

  searchUser(id: string) {

    console.log('Searching User:', id);

    this.searchSubject.next(id.trim());

  }

  ngOnDestroy() {

    this.subscription.unsubscribe();

  }

}
