import { Component, signal } from '@angular/core';
import { UserService } from '../../services/user-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-user-details',
  styleUrl: './user-details.css',
  templateUrl: './user-details.html',
})
export class UserDetails {
  userData:any = signal("");
  constructor(public userService: UserService, public route: ActivatedRoute) {}
  ngOnInit() {
    const users = this.userService.userList();
    console.log(users);
    this.route.params.subscribe(params => {
      // console.log("Params", params);
      const filteredUser = users.filter((item) => item.id == params['id']);
      // console.log("Filtered User", filteredUser);
      this.userData.set(filteredUser[0]);
    });
  }
}
