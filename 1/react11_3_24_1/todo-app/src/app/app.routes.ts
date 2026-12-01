import { Routes } from '@angular/router';
import { TaskCalendarComponent } from './task-calendar/task-calendar';
import { TaskDetailComponent } from './task-detail/task-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'calendar', pathMatch: 'full' },
  { path: 'calendar', component: TaskCalendarComponent },
  { path: 'calendar/:date', component: TaskCalendarComponent },
  { path: 'task/:id', component: TaskDetailComponent },
];
