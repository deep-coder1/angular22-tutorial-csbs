import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Profile } from './pages/profile/profile';
import { Login } from './pages/login/login';
import { About } from './pages/about/about';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { Users } from './pages/users/users';
import { UserDetails } from './pages/user-details/user-details';
import { Home2 } from './pages/home2/home2';
import { User2 } from './pages/user2/user2';
import { Setting } from './pages/setting/setting';
import { Admin } from './pages/admin/admin';
import { ProductList } from './components/product-list/product-list';
import { ProductDetails } from './components/product-details/product-details';
import { UserList } from './components/user-list/user-list';
import { AddUser } from './components/add-user/add-user';
import { EditUser } from './components/edit-user/edit-user';

export const routes: Routes = [
    // {path: '', redirectTo: 'home', pathMatch: 'full'},
    //     {path: 'home', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
    // }

    {path: "home", component:Home},
    // {path: "about", component:About},
    {path: "about/:name/:age", component:About},
    {path: "about/:name", component:About},
    {path: "about", component:About},
    {path: "login", component:Login},
    {path: "profile", component:Profile},
    // {path: "**", redirectTo:""}
    {path: "users", component:Users},
    {path: "user-details/:id", component:UserDetails},
    
    // Nested routes
    // {path: "", component:Home2},
    {path: "admin", loadComponent:()=> import('./pages/admin/admin').then((c)=>c.Admin),},
    {path: "user2", 
        // component:User2,
        loadComponent:()=> import('./pages/user2/user2').then((c)=>c.User2),

        children:[
            {path: '', redirectTo:"profile", pathMatch:"full"},
            {path: 'profile', loadComponent:()=> import('./pages/profile/profile').then((c)=>c.Profile),},
            {path: 'setting', loadComponent:()=> import('./pages/setting/setting').then((c)=>c.Setting),},
        ]
    },
    // {path: '', component:ProductList},
    // {path: 'details/:id', component:ProductDetails},

    {path: 'user-list', component:UserList},
    {path: 'add', component:AddUser},
    {path: 'edit/:id', component:EditUser},

    {path: "**", component:PageNotFound},
];
