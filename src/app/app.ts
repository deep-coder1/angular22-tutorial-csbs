import { Component, computed, effect, Signal, signal, WritableSignal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DisplayCount } from './display-count/display-count';
import { ControlCount } from './control-count/control-count';
import { Footer } from './footer/footer';
import { CommonModule } from '@angular/common';
import { TrimTextPipe } from './custom-pipe/trim-text-pipe';
import { CurrencyConvertorPipe } from './custom-pipe/currency-convertor-pipe';
import { Header } from './components/header/header';
import { FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { email, form, FormField, maxLength, minLength, required } from '@angular/forms/signals';
import { ProductService } from './services/product-service';
import { Products } from './services/products';
import { ProductDataType } from './services/productDataType';
import { ProductList } from './components/product-list/product-list';
import {MatButtonModule} from '@angular/material/button';
import {MatBadgeModule} from '@angular/material/badge';
import {MatCardModule} from '@angular/material/card';
// import { UserList } from './components/user-list/user-list';
// import { Profile } from './profile/profile';
// import { UserData } from './user-data/user-data';
// import { AdminData } from './admin-data/admin-data';
// import { FormsModule } from '@angular/forms';
// import { CommonModule, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
// import { SearchBox } from './search-box/search-box';
// import { Child } from './child/child';

@Component({
  // imports: [RouterOutlet, Profile, UserData, AdminData, FormsModule, CommonModule, NgSwitchCase, NgSwitch, NgSwitchDefault, SearchBox, Child],
  // imports: [RouterOutlet, DisplayCount, ControlCount, Footer, CommonModule, TrimTextPipe, CurrencyConvertorPipe],
  // imports: [CommonModule, RouterOutlet, RouterLink, Header],
  // imports: [CommonModule, RouterOutlet, Header, RouterLink],
  // Reactive Forms in Angular
  // imports: [CommonModule, ReactiveFormsModule],
  // Signal Forms in Angular 22 
  // imports: [CommonModule, FormField, FormsModule],
  // Dynamic Routing with API 
  // imports: [CommonModule, RouterOutlet, ProductList],
  // Integrate JSON Server API in Angular
  // imports: [CommonModule, UserList],
  // POST API Integrate
  // Angular Material UI
  imports: [CommonModule, RouterOutlet, RouterLink, MatButtonModule, MatBadgeModule, MatCardModule],
  
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  // template:`<h1>Inline Template {{name}}<h1>`,
  // styleUrls:["./app.css","./common.css"],
})
// export class App {
//   name="Deepak Thakur"
//   email="ndktbd@gmail.com"
//   getName(){
//     return this.name;
//   }
//   getValue(a:number,b:number){
//     return a+b;
//   }
// }

// Events Binding
// export class App {
//   // callMe(){
//   //   alert("Hello Angular 22")
//   // }

//   count = 0;
//   counter(action: string) {
//     if (action == 'minus') {
//       this.count>0 && this.count--;
//     } else {
//       this.count++;
//     }
//     this.showUserName();
//   }

//   showUserName(){
//     alert("Hello");
//   }
// }

// // Events
// export class App {
//   handleEvent(eventName:string){
//     console.log(eventName);
//   }
// }

// // Data Types in Angular
// export class App {
//   data:any = 20

//   updateData(val:number, user:string){
//     this.data=val
//     console.log(user);

//     console.log(this.sum(10,20));
//   }

//   sum(a:number,b:number):number{
//     return a+b
//   }

//   handleEvent(event:PointerEvent | Event | MouseEvent){
//     console.log(event);
//   }

//   handleEvent2(event:Event){
//     console.log(event);
//   }
// }

// Angular Property Binding
// export class App {
//   btnDisable=false;
//   inputReadonly=false;
//   url="https://dac.digital/wp-content/uploads/2023/05/angular-logo-1-1920x1920-optimized.png"

//   toggle(){
//     this.btnDisable=!this.btnDisable;
//   }
// }

// // Signals
// export class App {
//   data = 10;
//   count = signal(0)

//   constructor(){
//     effect(()=>{
//       console.log("This is data ", this.data)
//       console.log("This is count ", this.count())
//       if(this.count()==10){
//         this.count.set(0)
//       }
//     })
//   }

//   updateData(){
//     this.data++
//   }

//   updateCount(){
//     this.count.set(this.count()+1)
//   }
// }

// Computed Signals in Angular
// export class App {
//   height = 100;
//   width = 20;
//   area = this.height * this.width;

//   handleHeight(){
//     // this.height += 10;
//     this.height = this.height + 10;
//     this.area = this.height * this.width;
//   }
// }

// export class App {
//   height = signal(100);
//   width = signal(20);
//   area = computed(()=> this.height()*this.width())
//   constructor(){
//     effect(()=>{
//       // console.log("area is : ", this.area());
//       console.log("is updating?");
//     })
//   }

//   handleHeight(){
//     this.height.set(this.height() + 10);
//   }
// }

// // Effect in Angular
// export class App {
//   speed = signal(0)
//   fruit=signal("apple")
//   color="black"

//   constructor(){
//     effect(()=>{
//       if(this.speed()>0 && this.speed()<80){
//         this.color="green"
//       }
//       if(this.speed()>80 && this.speed()<120){
//         this.color="orange"
//       }
//       if(this.speed()>=120){
//         this.color="red"
//       }
//       console.log("speed : ", this.speed());
//     })

//     effect(()=> {
//       console.log(this.fruit())
//     })
//   }

//   increaseSpeed(){
//     this.speed.set(this.speed()+10)
//   }

//   changeFruit(){
//     this.fruit.set('banana')
//   }
// }

// Angular Signals Data Types
// export class App {
//   data:WritableSignal<string | number | boolean> = signal<string | number | boolean>("deepak");
//   // speed = computed(()=> this.data() === "deepak" ? 100 : 0);
//   users:WritableSignal<string[]> = signal<string[]>(["deepak", "thakur", "ndktbd"]);
//   speed:Signal<number> = computed<number>(()=>90)

//   handleData() {
//     // this.data.set("thakur");
//     this.users.update((item)=>[...item, "sandeep"])
//     console.log(this.users());
//   }
// }

// // Get and Set Values with Input Fields
// export class App {
//   name:WritableSignal<string> = signal('')

//   resetValue(){
//     this.name.set('Deepak Thakur')
//   }

//   setValue(val:string){
//     this.name.set(val)
//   }
// }

// // Style Options and Rules in Angular 22
// export class App{

// }

// // Angular 22 Control Flow Statements
// export class App{
//   isLogin = signal(false)
//   show = signal(true)
//   status = signal('error')

//   handleLogin(status:boolean){
//     this.isLogin.set(status)
//   }

//   handleStatus(event:Event){
//     let target = event.target as HTMLSelectElement;
//     this.status.set(target.value)
//   }
// }

// // @for and For Loop in Angular
// export class App{
//   users = signal(["Deepak", "Sam", "Peter", "Bruce"])
//   usersDetail = signal([
//     {id:1, name:"Deepak", surname:"Thakur", email:"deepak@example.com"},
//     {id:2, name:"Sam", surname:"Singh", email:"sam@test.com"},
//     {id:2, name:"Peter", surname:"Rana", email:"pater@test.com"},
//     {id:2, name:"Bruce", surname:"Yadav", email:"rahubruce@test.com"},
//   ])
// }

// // @switch and Switch Statement in Angular
// export class App{
//   status = signal("notStarted")
//   handleSwitch(event:Event){
//     let target = event.target as HTMLSelectElement;
//     this.status.set(target.value)
//   }
// }

// // Two-Way Data Binding
// export class App{
//   // name = signal("Deepak Thakur")
//   // age=25

//   userData=signal({
//     name:"deepak thakur",
//     age:14,
//     email:"deepak@test.com"
//   })

//   // updateUserData(key:string, val:string){
//   //   if(key=='name'){
//   //     this.userData.update((item)=>({...item,name:val}))
//   //   }

//   //   if(key=='age'){
//   //     this.userData.update((item)=>({...item,age:parseInt(val)}))
//   //   }

//   //   if(key=='email'){
//   //     this.userData.update((item)=>({...item,email:val}))
//   //   }
//   // }

//     updateUserData(key:string, val:string){
//       this.userData.update((item)=>({...item,key:val}))
//     }
// }

// Angular Signals Getter and Setter
// export class App{
//   userName = signal("Deepak Thakur")
//   userData = signal({
//     college:"AISECT University",
//     email:"deepak@test.com"
//   })

//   get uName(){
//     return this.userName();
//   }

//   set uName(val:string){
//     this.userName.set(val)
//   }

//   get userCollege(){
//     return this.userData().college
//   }

//   set userCollege(val){
//     this.userData.update((item)=>({...item,college:val}))
//   }

// }

// // To-Do List with Signals
// export class App {
//   tasks = signal([{ id: 0, title: 'Team lunch', completed: false }]);
//   title = signal('');

//   addTask() {
//     // // console.log("Title: ", this.title())
//     // this.tasks.update((item)=> (
//     //   [...item,{id:this.tasks().length,title:this.title(),completed:false}]
//     // ))
//     // this.title.set('');
    
//     if (this.title()) {
//       // console.log("Title: ", this.title())
//       this.tasks.update((item) => [
//         ...item,
//         { id: this.tasks().length, title: this.title(), completed: false },
//       ]);
//       this.title.set('');
//     }
//   }

//   deleteTask(id: number) {
//     this.tasks.update((tasks) => tasks.filter((task) => task.id != id));
//   }
// }


// // Directives in Angular 22
// CommonModule --> Import necessary
// export class App{
//   isLogin = signal(true)
//   users = signal(["deepak", "sam", "peter", "bruce"])
//   pColor="red"
// }

// ngFor Directive in Angular 
// CommonModule --> Import necessary
// export class App{
//   students = ["Deepak", "Sam", "Peter", "Bruce", "Rahul", "Sandeep", ]

//   studentsData = signal([
//     {id:1, name:"Deepak", age:25, email:"deepak@test.com"},
//     {id:2, name:"Sam", age:30, email:"sam@test.com"},
//     {id:3, name:"Peter", age:35, email:"peter@test.com"},
//     {id:4, name:"Bruce", age:40, email:"bruce@test.com"}
//   ])

//   // Nested ngFor loop Directive
//   member = signal([
//     {id:1, name:"Deepak", skills:["Angular", "React", "Vue"]},
//     {id:2, name:"Sam", skills:["Java", "Python", "C++"]},
//   ])

// }

// // ngIf Directive in Angular 
// export class App{
//   login = false;
//   block = 0;

//   updateBlock() {
//     // this.block = (this.block % 3) + 1;
//     // this.block = this.block + 1;
//     this.block++;
//   }
// }

// // ngSwitch Directive in Angular
// // NgSwitchCase, NgSwitch, NgSwitchDefault imports important
// export class App{
//   color = "green"

//   changeColor(color:string){
//     this.color = color;
//   }
// }

// // Inline Component
// export class App{
//   nums=signal([0,1,2,3,4,5])
// }

// // Pass Data from Parent to Child in Angular 
// // Pass Data from Child to Parent Component 
// export class App{
//   // userName = signal("deepak thakur")
//   users = signal(['deepak', 'peter', 'sam', 'bruce'])
//   newUser = signal('')
//   selectedUserName = signal('')

//   // addNewUser(){
//   //   if(this.newUser()){
//   //     this.users.update((item)=>[...item, this.newUser()])
//   //     this.newUser.set('')
//   //   }
//   // }

//   addNewUser(){
//     this.users.update((data)=>([...data, this.newUser()]))
//     this.newUser.set('');
//     this.selectedUserName = signal('')
//   }

//   selectedUser(name:string){
//     console.log(name)
//     this.selectedUserName.set(name)
//   }

//   deleteUser(name:string){
//     console.log(name)
//     this.users.update((data)=>data.filter((item)=>item!=name))
//   }
// }

// // Global State with Signals 
// export class App{

// }

// // Counter App in Angular with Signals
// export class App{
//   counter:WritableSignal<number>=signal<number>(0)

//   increment(){
//     this.counter.update((val)=>val+1)
//   }
//   decrement(){
//     if(this.counter()>0){
//       this.counter.update((val)=>val-1)
//     }
//   }
//   reset(){
//     this.counter.set(0)
//   }
// }

// // Make Angular Component Without CLI 
// export class App{
//   counter:WritableSignal<number>=signal<number>(0)
// }

// // Pipes in Angular 
// // CommonModule --> Import necessary
// export class App{
//   title = signal("Angular 22 Pipes")
//   text = signal("")
//   mobile = signal("samsung")
//   date = signal("11-25-2026")
//   today = signal(new Date())
//   price = signal(10000)
//   user = signal({
//     name:"Deepak Thakur",
//     email:"deepak@test.com",
//     age:26
//   })
// }

// // Custom Pipes in Angular
// //  ng g pipe custom-pipe/trimText -- Generate custom pipe
// // ng g pipe custom-pipe/currency-convertor
// export class App{
//   title = signal("Angular 22 Custom Pipes")
//   name = signal("My name is deepak thakur")
//   mobile = signal("samsung")
//   date = signal("11-26-2026")
//   price = signal(10000)
//   amount = signal(20)
// }


// // Routing in Angular 
// // RouterOutlet, RouterLink -- Import necessary
// export class App{
//   title = signal("Angular 22 Routing")
// }

// // Header Component for Angular Routing 
// ng g c components/header
// export class App{
// }

// // 404 Page and Redirection in Angular Routing
// // ng g c pages/page-not-found
// export class App{
// }

// // Query Params in Angular Routing 
// export class App{
// }

// // Route Params in Angular Routing 
// export class App{
// }

// // Nested or Child Routing in Angular 22 
// // ng g c pages/home2
// // ng g c pages/user2
// // ng g c pages/setting

// Lazy Loading with Routing in Angular 
// ng g c pages/admin

// export class App {
// }

// // Forms in Angular 
// // Reactive Forms in Angular
// // ReactiveFormsModule Import necessary
// export class App {
//   email = new FormControl("default@test.com")
//   password = new FormControl("12345")

//   login(){
//     console.log(this.email.value, this.password.value);
//   }

//   reset(){
//     this.email.setValue("");
//     this.password.setValue("");
//   }
// }

// // Form Grouping in Reactive Forms
// // Reactive Forms Validation 
// export class App{
//   loginForm = new FormGroup({
//     name:new FormControl('', [Validators.required, Validators.maxLength(20)]),
//     email:new FormControl('', [Validators.required, Validators.email]),
//     password:new FormControl('', [Validators.required, Validators.minLength(5)]),
//   })

//   get name(){
//     return this.loginForm.get('name')
//   }

//   get email(){
//     return this.loginForm.get('email')
//   }

//   get password(){
//     return this.loginForm.get('password')
//   }

//   handleProfile(){
//     console.log(this.loginForm.value);
//   }

//   reset(){
//     this.loginForm.setValue({
//       name: '',
//       password: '',
//       email: '',
//     })
//   }
  
// }


// Signal Forms in Angular 22 
// from, FormField import necessary
// import { form, FormField } from '@angular/forms/signals';

// // Signal Forms Validation
// // import { email, form, FormField, maxLength, minLength, required } from '@angular/forms/signals';
// // imports: [CommonModule, FormField,],
// // These are the necessary imports for Signal Forms and Validation in Angular 22.
// export class App{

//   // loginModel = signal({email: 'deepak@test.com', password: '1234'})
//   loginModel = signal({email: '', password: ''})

//   // loginForm = form(this.loginModel);
//   loginForm = form(this.loginModel,(field)=>{
//     required(field.email, {message: "Email is required"});
//     email(field.email, {message: "Email is not valid"});
//     minLength(field.email,5,{message: "Email must be at least 5 characters long"});
//     required(field.password, {message: "Password is required"});
//     minLength(field.password,5,{message: "Password must be at least 5 characters long"});
//     maxLength(field.password,10,{message: "Password must be at most 10 characters long"});

//   });

//   submitForm(){
//     console.log(this.loginForm().value())
//   }

//   resetForm(){
//     this.loginModel.set({email: '', password: ''});
//   }
// }


// // Template-Driven Forms
// // FormsModule --> Imports
// export class App {

//   userDetails:any=undefined
//   addUser(data:NgForm){
//     console.log(data);
//     this.userDetails=data
//   }
// }

// // Services in Angular 
// // ng g service services/productService
// export class App{
//   productData:any=signal([]);
//   constructor(private productService: ProductService) {
//   }
//   // ngOnInit() {
//   //   const products = this.productService.getProducts();
//   //   console.log('Products:', products);
//   //   this.productData.set(products);
//   // }

//   loadProducts() {
//     const products = this.productService.getProducts();
//     console.log('Products:', products);
//     this.productData.set(products);
//   }
// }


// // API in Angular 22
// // Call API in Angular
// // https://dummyjson.com/products
// // ng g s services/products

// // Interface for API Data in Angular 22
// // Dynamic Routing with API 
// // ng g c components/product-list
// // ng g c components/product-details
// export class App{
//   // // productData:any=signal('')
//   // // Interface for API Data in Angular 22
//   // productData = signal<ProductDataType[] | undefined>(undefined)
//   // constructor(private products: Products) {}

//   // ngOnInit() {
//   //   // this.products.getProducts().then((data) => {
//   //   // Interface for API Data in Angular 22
//   //   this.products.getProducts().subscribe((data) => {
//   //     console.log('Products:', data);
//   //     this.productData.set(data.products)
//   //   });
//   // }
  
// }

// // JSON Server for API in Angular 
// // Integrate JSON Server API in Angular
// // ng g c components/user-list
// // ng g s services/user-service-json
// export class App{
// }

// Integrate POST API in Angular 
// npx json-server db.json
// Call Delete API in Angular 22 
// Populate Data in Angular Form
// ng g c components/edit-user
// Call PUT API to Update Data

// Tailwind CSS with Angular
// Setup Tailwind CSS in Angular
// npm install tailwindcss @tailwindcss/postcss postcss --force
export class App{

}

// Material UI with Angular 
// ng add @angular/material

// Make Angular Production Build 
// ng build
// npm i -g http-server
// cd dist/my-app/browser
// http-server -p 7000
// http://10.161.149.207:7000 --> This port come for production build
// http://127.0.0.1:7000
