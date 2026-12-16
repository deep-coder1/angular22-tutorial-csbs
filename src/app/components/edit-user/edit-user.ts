import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserServiceJson } from '../../services/user-service-json';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-edit-user',
  styleUrl: './edit-user.css',
  templateUrl: './edit-user.html',
})
export class EditUser {

  name = new FormControl('');
  age = new FormControl('');
  email = new FormControl('');

  constructor(private userService: UserServiceJson, private activeRouter: ActivatedRoute) {}

  // ngOnInit() {
  //   let id = this.activeRouter.snapshot.paramMap.get('id');
  //   console.log("Edit User ID: ", id)
  //   this.userService.editUser(Number(id), {name: '', age: 0, email: ''}).subscribe((data) => {
  //     console.log("User Data for Editing:", data)
  //     if (data) {
  //       this.name.setValue(data.name);
  //       // this.age.setValue(data.age);
  //       this.email.setValue(data.email);
  //     }
  //   });


    // if (id) {
    //   this.userService.getUsers().subscribe((data) => {
    //     let userData = data.find(user => user.id === Number(id));
    //     if (userData) {
    //       this.name.setValue(userData.name);
    //       this.age.setValue(userData.age);
    //       this.email.setValue(userData.email);
    //     }
    //   });
    // }
  // }

  // ngOnInit() {
  //   let id = this.activeRouter.snapshot.paramMap.get('id');
  //   console.log("Edit User ID: ", id)
  //   if (id) {
  //     this.userService.getUsers().subscribe((data) => {
  //       let userData = data.find(user => user.id === Number(id));
  //       if (userData) {
  //         this.name.setValue(userData.name);
  //         this.age.setValue(userData.age);
  //         this.email.setValue(userData.email);
  //       }
  //     });
  //   }
  // }

  ngOnInit() {
    let id = this.activeRouter.snapshot.paramMap.get('id');
    console.log("Edit User ID: ", id)
    if (id) {
      this.userService.getUser(id).subscribe((data) => {
        console.log("Edit data clg: ", data)
        this.name.setValue(data.name);
        this.age.setValue(data.age.toString());
        this.email.setValue(data.email);
      });
    }
  }

  editUser(){}

  // editUser(id: number | undefined) {
  //   if (id) {
  //     // Navigate to the edit user page with the user ID
  //     // window.location.href = `/edit/${id}`;
  //     this.router.navigate([`/edit/${id}`]);
  //     // window.location.href = `/edit/${id}`;
  //   }
  // }
}
