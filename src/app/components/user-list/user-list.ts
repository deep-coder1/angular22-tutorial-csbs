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
    // this.userService.getUsers().subscribe((data) => {
    //   console.log("Users Data:", data)
    //   this.usersData.set(data);
    // });

    this.getUsers();
  }

  getUsers() {
    this.userService.getUsers().subscribe((data) => {
      console.log("Users Data:", data)
      this.usersData.set(data);
    });
  }

  deleteUser(id: number | undefined) {
    // console.log("Deleting user with ID:", id);
    if (id) {
      this.userService.deleteUser(id)?.subscribe((resp) => {
        if (resp) {
          this.getUsers()
        }
      })
    }
  }

  // deleteUser(id: number | undefined) {
  //   // console.log("Deleting user with ID:", id);
  //   if (id === undefined) {
  //     console.error('User ID is undefined. Cannot delete user.');
  //     return;
  //   }
  //   if (confirm("Are you sure you want to delete this user?")) {
  //     this.userService.deleteUser(id)?.subscribe(
  //       (response) => {
  //         console.log('User deleted successfully:', response);
  //         // Refresh the user list after deletion
  //         this.getUsers();
  //       },
  //       (error) => {
  //         console.error('Error deleting user:', error);
  //       }
  //     );
  //   }
  // }

}
