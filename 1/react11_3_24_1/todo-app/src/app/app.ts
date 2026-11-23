import { Component } from '@angular/core';
import { TaskCalendarComponent } from './task-calendar/task-calendar'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskCalendarComponent], 
  templateUrl: './app.html',        
  styleUrl: './app.css'             
})
export class App {
  title = 'task-calendar';
}