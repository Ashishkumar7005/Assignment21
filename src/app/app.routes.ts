import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { AuthComponent } from './components/auth/auth';
import { AdminComponent } from './components/admin/admin';
import { CustomerComponent } from './components/customer/customer';
import { AboutComponent } from './components/about/about';
import { ContactComponent } from './components/contact/contact';
import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
  { path: '', component: HomeComponent
   },
  { path: 'auth', component: AuthComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'admin' }
  },
  {
    path: 'customer',
    component: CustomerComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'customer' }
  },
  { path: '**', redirectTo: '' }
];