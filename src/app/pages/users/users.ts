import { Component } from '@angular/core';
import { UserService } from '../../services/user-service';
import { signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users {
  userData:any = signal("");
  
constructor(public userService: UserService) {}
  ngOnInit() {
    const users = this.userService.userList();
    console.log(users);
    this.userData.set(users);
  }

}
