import { Component, computed, HostListener, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Task, Priority, TaskStatus } from '../models/task';

@Component({
  selector: 'app-task-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './task-calendar.html',
  styleUrl: './task-calendar.css'
})
export class TaskCalendarComponent implements OnInit {
  private storageKey = 'angular_tasks_v1';
  private route = inject(ActivatedRoute);

  tasks = signal<Task[]>(this.loadTasks());

  selectedDate = signal<string>(this.getTodayString());

  filterPriority = signal<Priority | 'all'>('all');
  filterStatus = signal<TaskStatus | 'all'>('all');

  newTaskTitle = signal('');
  newTaskPriority = signal<Priority>('medium');
  addTaskError = signal<string>('');

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const date = params.get('date');
      if (date) this.selectedDate.set(date);
    });
  }

  private getTodayString(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  private loadTasks(): Task[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Task[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    const today = this.getTodayString();
    return [
      { id: 1, title: 'Сделать отчёт', dueDate: today, priority: 'high', status: 'pending' },
      { id: 2, title: 'Проверить почту', dueDate: today, priority: 'low', status: 'completed' }
    ];
  }

  private persistTasks(tasks: Task[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }

  @HostListener('window:storage', ['$event'])
  onStorage(event: StorageEvent): void {
    if (event.key === this.storageKey) {
      this.tasks.set(this.loadTasks());
    }
  }

  @HostListener('window:focus')
  onFocus(): void {
    this.tasks.set(this.loadTasks());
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
    for (const task of this.tasks()) {
      counts[task.dueDate] = (counts[task.dueDate] || 0) + 1;
    }
    return counts;
  });

  filteredTasks = computed(() => {
    return this.tasks().filter((task) => {
      const matchDate = task.dueDate === this.selectedDate();
      const matchPriority =
        this.filterPriority() === 'all' || task.priority === this.filterPriority();
      const matchStatus = this.filterStatus() === 'all' || task.status === this.filterStatus();
      return matchDate && matchPriority && matchStatus;
    });
  });

  selectedDateTaskCount = computed(() => {
    return this.tasks().filter((t) => t.dueDate === this.selectedDate()).length;
  });

  selectDate(dateStr: string) {
    this.selectedDate.set(dateStr);
  }

  changeStatus(taskId: number) {
    this.tasks.update((tasks) => {
      const next = tasks.map((t) =>
        t.id === taskId
          ? { ...t, status: (t.status === 'pending' ? 'completed' : 'pending') as TaskStatus }
          : t
      );
      this.persistTasks(next);
      return next;
    });
  }

  updateDueDate(taskId: number, newDate: string) {
    this.tasks.update((tasks) => {
      const next = tasks.map((t) => (t.id === taskId ? { ...t, dueDate: newDate } : t));
      this.persistTasks(next);
      return next;
    });
  }

  addTask() {
    const title = this.newTaskTitle().trim();
    if (!title) {
      this.addTaskError.set('Введите название задачи');
      return;
    }
    this.addTaskError.set('');

    const newTask: Task = {
      id: Date.now(),
      title,
      dueDate: this.selectedDate(),
      priority: this.newTaskPriority(),
      status: 'pending'
    };

    this.tasks.update((tasks) => {
      const next = [...tasks, newTask];
      this.persistTasks(next);
      return next;
    });
    this.newTaskTitle.set('');
  }
}
