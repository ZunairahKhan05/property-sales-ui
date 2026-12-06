import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { PropertiesComponent } from './components/properties/properties.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home | London Property Sales' },
  { path: 'properties', component: PropertiesComponent, title: 'Properties | London Property Sales' },
  { path: 'login', component: LoginComponent, title: 'Log in | London Property Sales' },
  { path: 'register', component: RegisterComponent, title: 'Register | London Property Sales' },
  { path: '**', redirectTo: '' }
];