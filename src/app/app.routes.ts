import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './common/about/about';
import { Contact } from './common/contact/contact';
import { Customer } from './common/customer/customer';
import { Add } from './common/add/add';
import { Status } from './common/status/status';
import { authGuard } from './guard/auth-guard';
import { childAuthGuard } from './guard/child-auth-guard';
import { Login } from './common/login/login';
import { Register } from './common/register/register';

export const routes: Routes = [
    {
        path: '', component: Home, canActivate: [authGuard]
    },
    {
        path: 'about', component: About, canActivate: [authGuard]
    },
    {
        path: 'about/:submenu/:id', component: About, canActivate: [authGuard]
    },
    {
        path: 'contact', loadComponent: ()=> import('./common/contact/contact').then(m=>m.Contact), canActivate: [authGuard]
    },
    {
        path: 'customer', component: Customer, canActivate: [authGuard], canActivateChild: [childAuthGuard],
        children: [
            {
                path: 'add', component: Add, canActivate: [childAuthGuard]
                
            },
            {
                path: 'edit/:id', component: Add,
                
            }
        ]
    },
    {
        path: 'login', component: Login
    },
    {
        path: 'register', component: Register
    },
    {
        path: '**', component: Status,
    }

];
