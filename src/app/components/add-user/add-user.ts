import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserServiceJson } from '../../services/user-service-json';
import { Router } from '@angular/router';
import { users } from '../../services/user-data-type';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-add-user',
  styleUrl: './add-user.css',
  templateUrl: './add-user.html',
})
export class AddUser {
  // name = new FormControl('', [Validators.required, Validators.minLength(3)]);
  name = new FormControl('');
  age = new FormControl('');
  email = new FormControl('');

  constructor(private userService: UserServiceJson, private router: Router) {}

  // addUser() {
    // const userData = {
    //   name: this.name.value,
    //   age: this.age.value,
    //   email: this.email.value,
    // };

    // console.log("User Data:", userData)

    // // Perform the POST request to add the user
    // fetch('http://localhost:3000/users', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(userData),
    // })
    //   .then((response) => response.json())
    //   .then((data) => {
    //     console.log('User added successfully:', data);
    //     // Reset the form fields after successful submission
    //     this.name.reset();
    //     this.age.reset();
    //     this.email.reset();
    //   })
    //   .catch((error) => {
    //     console.error('Error adding user:', error);
    //   });
  // }

  addUser() {
    let name = this.name.value;
    let age = this.age.value;
    let email = this.email.value;

    let userData = {
      name: name,
      age: age,
      email: email,
    };

    console.log("User Data:", userData);
    if (name && age && email) {
      let userData: users = {
        name: name,
        age:Number (age),
        email: email
      };
      this.userService.addUser(userData).subscribe(
        (response) => {
          console.log('User added successfully:', response);
          // Reset the form fields after successful submission
          this.name.reset();
          this.age.reset();
          this.email.reset();
          // Navigate to the user list page after adding the user
          this.router.navigate(['/user-list']);
        },
        (error) => {
          console.error('Error adding user:', error);
        }
      );
    }
  }
}
