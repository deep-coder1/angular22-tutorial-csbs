import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Profile } from './pages/profile/profile';
import { Login } from './pages/login/login';
import { About } from './pages/about/about';
import { PageNotFound } from './pages/page-not-found/page-not-found';

export const routes: Routes = [
    // {path: '', redirectTo: 'home', pathMatch: 'full'},
    //     {path: 'home', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
    // }

    {path: "", component:Home},
    // {path: "about", component:About},
    {path: "about/:name/:age", component:About},
    {path: "about/:name", component:About},
    {path: "about", component:About},
    {path: "login", component:Login},
    {path: "profile", component:Profile},
    {path: "**", component:PageNotFound}
    // {path: "**", redirectTo:""}
];
