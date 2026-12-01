import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
// export class Home {

//   constructor(public router:Router){}

//   goToProfile(){
//     this.router.navigate(['profile'])
//   }
// }

// Query Params in Angular Routing
export class Home{
  userData = signal({ id: 1, name: 'deepak', age: 26 });

  goToJohnsProfile(){
    this.router.navigate(['profile'], { queryParams: { id: 11, name: 'John', age: 30 } });
  }

  constructor(public router:Router){}

  goToAboutPage(){
    const user = this.userData();
    this.router.navigate(['about', user.name, user.age]);
  }
}