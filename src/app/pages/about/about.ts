import { Component, signal, Signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {

  userName = signal('');
  userAge = signal('');

  constructor(public route: ActivatedRoute) { }
  
  ngOnInit() {
    this.route.params.subscribe(params => {
      // console.log(params);
      this.userName.set(params['name']);
      this.userAge.set(params['age']);
    });
  }
}
