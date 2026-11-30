import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  id = signal(0);
  age = signal(0);
  name = signal('');

  constructor(public route:ActivatedRoute){}
  ngOnInit(){
    this.route.queryParams.subscribe((params)=>{
      console.log(params);
      this.id.set(params['id']);
      this.name.set(params['name']);
      this.age.set(params['age']);
    })
  }
}
