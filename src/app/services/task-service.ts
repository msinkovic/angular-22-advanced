import {inject, Injectable, signal} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {API_URL} from '../app.config';
import {Task} from '../models/task';
import {UserService} from './user-service';
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_URL) + '/tasks';
  private readonly userService = inject(UserService);

  tasks = signal<Task[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  loadTasks(): void {
    this.loading.set(true);
    this.error.set('null');
    this.http.get<Task[]>(this.baseUrl).subscribe({
      next: tasks => this.tasks.set(tasks),
      error: err => this.error.set(err),
      complete: () => this.loading.set(false)
    })
  }

  createTask(data: Partial<Task>): void {
    this.loading.set(true);
    this.error.set('null');

    data.assignee = this.userService.currentUser()?.name ?? 'Nepoznato';

    this.http.post<Task>(this.baseUrl, data).subscribe({
      next: task => this.tasks.update(current => [...current, task]),
      error: err => this.error.set('Greska kod kreiranja'),
      complete: () => this.loading.set(false)
    })
  }

  updateTask(id: string, data: Partial<Task>): void {
    this.loading.set(true);
    this.error.set('null');
    this.http.put<Task>(this.baseUrl + '/' + id, data).subscribe({
      next: task => this.tasks.update(current =>
        current.map(t => t.id === id ? { ...t, ...task } : t)
      ),
      error: err => this.error.set('Greska kod azuriranja'),
      complete: () => this.loading.set(false)
    })
  }

  deleteTask(id: string): void {
    this.loading.set(true);
    this.error.set('null');
    this.http.delete<void>(this.baseUrl + '/' + id).subscribe({
      next: () => this.tasks.update(current => current.filter(t=> t.id !== id)),
      error: err => this.error.set('Greska kod brisanja'),
      complete: () => this.loading.set(false)
    })
  }

  search(query: string): Observable<Task[]> {
    const params = new HttpParams().set("title:contains", query);
    return this.http.get<Task[]>(this.baseUrl, { params });
  }

}
