import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Team {
  id: number;
  name: string;
  created_at?: string;
  members_count?: number;
}

@Injectable({ providedIn: 'root' })
export class TeamService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private readonly baseUrl = 'http://localhost:3000';

  getTeams(): Observable<Team[]> {
    return this.http.get<Team[]>(`${this.baseUrl}/api/teams`, {
      headers: this.authService.authHeaders()
    });
  }

  createTeam(name: string): Observable<Team> {
    return this.http.post<Team>(
      `${this.baseUrl}/api/teams`,
      { name },
      { headers: this.authService.authHeaders() }
    );
  }
}
