import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserServiceJson } from '../../services/user-service-json';
import { ActivatedRoute, Router } from '@angular/router';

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

  constructor(private userService: UserServiceJson, private activeRouter: ActivatedRoute, private router:Router) {}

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

  editUser(){
    let id = this.activeRouter.snapshot.paramMap.get('id');
    let name = this.name.value;
    let age = this.age.value;
    let email = this.email.value;
    if (name && age && email && id) {
      let data = {
        name:name,
        age:Number(age),
        email:email,
      }
      this.userService.userEdit(data,id).subscribe((item) => {
        this.router.navigate(['/user-list']);
      })
    }
  }
}
