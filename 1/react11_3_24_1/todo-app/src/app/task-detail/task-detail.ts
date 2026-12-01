import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Task } from '../models/task';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './task-detail.html'
})
export class TaskDetailComponent {
  task = signal<Task | null>(null);
  notFound = signal(false);
  private storageKey = 'angular_tasks_v1';

  constructor(private route: ActivatedRoute) {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      const id = idParam ? Number(idParam) : NaN;
      let tasks: Task[] = [];
      try {
        const raw = localStorage.getItem(this.storageKey);
        tasks = raw ? (JSON.parse(raw) as Task[]) : [];
      } catch {
        tasks = [];
      }
      const found = tasks.find((t) => t.id === id) ?? null;
      this.task.set(found);
      this.notFound.set(!found);
    });
  }
}
