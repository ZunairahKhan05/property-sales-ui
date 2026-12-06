import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { PropertiesComponent } from './components/properties/properties.component';
import { PropertyDetailComponent } from './components/property-detail/property-detail.component';
import { PropertyFormComponent } from './components/property-form/property-form.component';
import { AnalyticsComponent } from './components/analytics/analytics.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { adminGuard, authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home | London Property Sales' },
  { path: 'properties', component: PropertiesComponent, title: 'Properties | London Property Sales' },
  { path: 'properties/new', component: PropertyFormComponent, canActivate: [adminGuard], title: 'Add property | London Property Sales' },
  { path: 'properties/:id', component: PropertyDetailComponent, title: 'Property | London Property Sales' },
  { path: 'properties/:id/edit', component: PropertyFormComponent, canActivate: [adminGuard], title: 'Edit property | London Property Sales' },
  { path: 'analytics', component: AnalyticsComponent, canActivate: [authGuard], title: 'Analytics | London Property Sales' },
  { path: 'login', component: LoginComponent, title: 'Log in | London Property Sales' },
  { path: 'register', component: RegisterComponent, title: 'Register | London Property Sales' },
  { path: '**', redirectTo: '' }
];