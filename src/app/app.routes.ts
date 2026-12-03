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
    {path: "", component:Home2},
    {path: "user2", component:User2,
        children:[
            {path: '', redirectTo:"profile", pathMatch:"full"},
            {path: 'profile', component:Profile},
            {path: 'setting', component:Setting},
        ]
    },

    {path: "**", component:PageNotFound},
];
