import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { CompleteComponent } from './complete/complete.component';
import { ChatComponent } from './chat/chat.component';
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'welcome',
    pathMatch: 'full'
  },
  {
    path: 'welcome',
    component: WelcomeComponent
  },

  {
    path: 'chat',
    component: ChatComponent
  },

  {
    path: 'complete',
    component: CompleteComponent
  },

  {
    path: 'admin-login',
    component: AdminLoginComponent
  },

  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: '**',
    redirectTo: 'welcome'
  }
];
