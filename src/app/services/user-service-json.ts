import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { users } from './user-data-type';

@Injectable({
  providedIn: 'root'
})

export class UserServiceJson {
    // Integrate JSON Server API in Angular
  url = 'http://localhost:3000/users';
  constructor(private http: HttpClient) {}

  getUsers() {
    return this.http.get<users[]>(this.url);
  }

  addUser(userData: users) {
    return this.http.post<users>(this.url, userData);
  }

  deleteUser(id: number | undefined) {
    if (id === undefined) {
      console.error('User ID is undefined. Cannot delete user.');
      return;
    }
    const deleteUrl = `${this.url}/${id}`;
    return this.http.delete(deleteUrl);
  }
}
