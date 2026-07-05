import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Comment {
  id: number;
  task_id: number;
  user_id: number;
  body: string;
  created_at?: string;
  author_name?: string;
}

@Injectable({ providedIn: 'root' })
export class CommentService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private readonly baseUrl = 'http://localhost:3000';

  getComments(taskId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.baseUrl}/api/comments`, {
      headers: this.authService.authHeaders(),
      params: { taskId: taskId.toString() }
    });
  }

  createComment(taskId: number, body: string): Observable<Comment> {
    return this.http.post<Comment>(
      `${this.baseUrl}/api/comments`,
      { taskId, body },
      { headers: this.authService.authHeaders() }
    );
  }
}
