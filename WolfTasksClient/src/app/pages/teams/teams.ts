import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Team, TeamService } from '../../services/team.service';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './teams.html',
  styleUrl: './teams.css'
})
export class TeamsComponent implements OnInit {
  private readonly teamService = inject(TeamService);

  teams: Team[] = [];
  newTeamName = '';
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    this.loadTeams();
  }

  loadTeams(): void {
    this.teamService.getTeams().subscribe({
      next: (teams) => {
        this.teams = teams;
      },
      error: () => {
        this.errorMessage = 'Unable to load teams.';
      }
    });
  }

  createTeam(): void {
    if (!this.newTeamName.trim()) {
      this.errorMessage = 'Enter a team name.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    this.teamService.createTeam(this.newTeamName.trim()).subscribe({
      next: (team) => {
        this.teams = [team, ...this.teams];
        this.newTeamName = '';
        this.successMessage = 'Team created successfully.';
      },
      error: () => {
        this.errorMessage = 'Could not create team.';
      }
    });
  }

  get totalMembers(): number {
    return this.teams.reduce((sum, team) => sum + (team.members_count ?? 0), 0);
  }
}
