import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Project {
  id: number;
  team_id: number;
  name: string;
  description?: string | null;
  status?: string;
  created_at?: string;
}

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private readonly baseUrl = 'http://localhost:3000';

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.baseUrl}/api/projects`, {
      headers: this.authService.authHeaders()
    });
  }

  createProject(teamId: number, name: string, description?: string): Observable<Project> {
    return this.http.post<Project>(
      `${this.baseUrl}/api/projects`,
      { teamId, name, description },
      { headers: this.authService.authHeaders() }
    );
  }
}
