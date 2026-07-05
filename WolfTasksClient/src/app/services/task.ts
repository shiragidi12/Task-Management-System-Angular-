import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Task {
  id: number;
  project_id: number;
  title: string;
  description?: string | null;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'normal' | 'high';
  assignee_id?: number | null;
  due_date?: string | null;
  order_index: number;
  created_at?: string;
  updated_at?: string;
}

export interface CreateTaskPayload {
  projectId: number;
  title: string;
  description?: string | null;
  status?: Task['status'];
  priority?: Task['priority'];
  assigneeId?: number | null;
  dueDate?: string | null;
  orderIndex?: number;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string | null;
  status?: Task['status'];
  priority?: Task['priority'];
  assignee_id?: number | null;
  due_date?: string | null;
  order_index?: number;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000';
  private readonly tokenKey = 'wolfTasksToken';

  getTasks(projectId?: number): Observable<Task[]> {
    let params = new HttpParams();

    if (projectId !== undefined) {
      params = params.set('projectId', projectId.toString());
    }

    return this.http.get<Task[]>(`${this.baseUrl}/api/tasks`, {
      headers: this.authHeaders(),
      params
    });
  }

  createTask(payload: CreateTaskPayload): Observable<Task> {
    const body = {
      projectId: payload.projectId,
      title: payload.title,
      description: payload.description ?? null,
      status: payload.status ?? 'todo',
      priority: payload.priority ?? 'normal',
      assigneeId: payload.assigneeId ?? null,
      dueDate: payload.dueDate ?? null,
      orderIndex: payload.orderIndex ?? 0
    };

    return this.http.post<Task>(`${this.baseUrl}/api/tasks`, body, {
      headers: this.authHeaders()
    });
  }

  updateTask(id: number, payload: UpdateTaskPayload): Observable<Task> {
    return this.http.patch<Task>(`${this.baseUrl}/api/tasks/${id}`, payload, {
      headers: this.authHeaders()
    });
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/tasks/${id}`, {
      headers: this.authHeaders()
    });
  }

  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  clearToken(): void {
    localStorage.removeItem(this.tokenKey);
  }

  private authHeaders(): HttpHeaders {
    const token = localStorage.getItem(this.tokenKey);

    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }
}
