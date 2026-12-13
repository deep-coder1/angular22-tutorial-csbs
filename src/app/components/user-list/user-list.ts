import { Component, signal } from '@angular/core';
// import { UserService } from '../../services/user-service';
import { users } from '../../services/user-data-type';
import { UserServiceJson } from '../../services/user-service-json';

@Component({
  imports: [],
  selector: 'app-user-list',
  styleUrl: './user-list.css',
  templateUrl: './user-list.html',
})
export class UserList {
  // usersData = signal<any[]>([]);
  usersData = signal<users[] | undefined>(undefined);
  constructor(private userService: UserServiceJson) {}
  ngOnInit() {
    this.userService.getUsers().subscribe((data) => {
      console.log("Users Data:", data)
      this.usersData.set(data);
    });
  }
}
