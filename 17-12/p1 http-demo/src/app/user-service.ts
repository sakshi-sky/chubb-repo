import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

@Service()
export class UserService {

  private http = inject(HttpClient);

  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  getUsers() {

    return this.http.get<User[]>(this.apiUrl);

  }

  getUserById(id: number) {

    return this.http.get<User>(`${this.apiUrl}/${id}`);

  }

}
