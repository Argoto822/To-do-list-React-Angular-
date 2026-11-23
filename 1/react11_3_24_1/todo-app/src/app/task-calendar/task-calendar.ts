import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task, Priority, TaskStatus } from '../models/task';

@Component({
  selector: 'app-task-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule],
   templateUrl: './task-calendar.html',   
  styleUrl: './task-calendar.css'        
})
export class TaskCalendarComponent {
  
  tasks = signal<Task[]>([
    { id: 1, title: 'Сделать отчет', dueDate: this.getTodayString(), priority: 'high', status: 'pending' },
    { id: 2, title: 'Купить продукты', dueDate: this.getTodayString(), priority: 'low', status: 'completed' }
  ]);

  selectedDate = signal<string>(this.getTodayString());
  
  // Фильтры
  filterPriority = signal<Priority | 'all'>('all');
  filterStatus = signal<TaskStatus | 'all'>('all');

  
  getTodayString(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  
  
  calendarDays = computed(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    return Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    });
  });

  
  tasksCountByDate = computed(() => {
    const counts: Record<string, number> = {};
    this.tasks().forEach(task => {
      counts[task.dueDate] = (counts[task.dueDate] || 0) + 1;
    });
    return counts;
  });

  
  filteredTasks = computed(() => {
    return this.tasks().filter(task => {
      const matchDate = task.dueDate === this.selectedDate();
      const matchPriority = this.filterPriority() === 'all' || task.priority === this.filterPriority();
      const matchStatus = this.filterStatus() === 'all' || task.status === this.filterStatus();
      return matchDate && matchPriority && matchStatus;
    });
  });

  
  selectedDateTaskCount = computed(() => {
    return this.tasks().filter(t => t.dueDate === this.selectedDate()).length;
  });

  
  selectDate(dateStr: string) {
    this.selectedDate.set(dateStr);
  }

  changeStatus(taskId: number) {
    this.tasks.update(tasks => 
      tasks.map(t => t.id === taskId 
        ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } 
        : t
      )
    );
  }

  
  updateDueDate(taskId: number, newDate: string) {
    this.tasks.update(tasks => 
      tasks.map(t => t.id === taskId ? { ...t, dueDate: newDate } : t)
    );
  }

  
  newTaskTitle = signal('');
  newTaskPriority = signal<Priority>('medium');

  addTask() {
    const title = this.newTaskTitle().trim();
    if (!title) return;

    const newTask: Task = {
      id: Date.now(),
      title: title,
      dueDate: this.selectedDate(), // Сразу ставим на выбранную дату
      priority: this.newTaskPriority(),
      status: 'pending'
    };

    this.tasks.update(tasks => [...tasks, newTask]);
    this.newTaskTitle.set('');
  }
}