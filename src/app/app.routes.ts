import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { LoginComponent } from './pages/login/login';
import { About } from './pages/about/about';
import { Dashboard } from './pages/dashboard/dashboard';
import { Gallery } from './pages/gallery/gallery';
import { Crud } from './pages/crud/crud';
import { Profile } from './pages/profile/profile';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'home', component: Home, title: 'Home' },
  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: 'about', component: About, title: 'Acerca de' },
  { path: 'dashboard', component: Dashboard, title: 'Dashboard', canActivate: [authGuard] },
  { path: 'gallery', component: Gallery, title: 'Galería', canActivate: [authGuard] },
  { path: 'crud', component: Crud, title: 'CRUD', canActivate: [authGuard] },
  { path: 'profile', component: Profile, title: 'Perfil', canActivate: [authGuard] },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home' },
];
