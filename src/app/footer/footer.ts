import { Component, signal } from "@angular/core";

@Component({
    selector:"app-footer",
    // template:"<div><h1>Footer Component</h1></div>",
    templateUrl:"./footer.html",
    // styles:"h1{color:orange}"
    styleUrl:"./footer.css"
})

export class Footer{
    name = signal("Deepak Thakur")
}