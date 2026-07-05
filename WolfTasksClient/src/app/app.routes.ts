import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';
import { AuthComponent } from './pages/auth/auth';
import { ProjectsComponent } from './pages/projects/projects';
import { TasksComponent } from './pages/tasks/tasks';
import { TeamsComponent } from './pages/teams/teams';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    component: AuthComponent,
    canActivate: [guestGuard]
  },
  {
    path: 'teams',
    component: TeamsComponent,
    canActivate: [authGuard]
  },
  {
    path: 'projects',
    component: ProjectsComponent,
    canActivate: [authGuard]
  },
  {
    path: 'tasks',
    component: TasksComponent,
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: 'auth'
  }
];
