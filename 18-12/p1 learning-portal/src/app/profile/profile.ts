import { Component, inject } from '@angular/core';
import { Auth } from '../auth';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  auth = inject(Auth);
  user = this.auth.user;
}
