import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Project, ProjectService } from '../../services/project.service';
import { Team, TeamService } from '../../services/team.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class ProjectsComponent implements OnInit {
  private readonly projectService = inject(ProjectService);
  private readonly teamService = inject(TeamService);

  teams: Team[] = [];
  projects: Project[] = [];
  form = {
    teamId: 0,
    name: '',
    description: ''
  };
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.teamService.getTeams().subscribe({
      next: (teams) => {
        this.teams = teams;
        if (teams.length > 0) {
          this.form.teamId = teams[0].id;
        }
      },
      error: () => {
        this.errorMessage = 'Unable to load teams.';
      }
    });

    this.projectService.getProjects().subscribe({
      next: (projects) => {
        this.projects = projects;
      },
      error: () => {
        this.errorMessage = 'Unable to load projects.';
      }
    });
  }

  createProject(): void {
    if (!this.form.teamId || !this.form.name.trim()) {
      this.errorMessage = 'Choose a team and provide a project name.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    this.projectService
      .createProject(this.form.teamId, this.form.name.trim(), this.form.description.trim())
      .subscribe({
        next: (project) => {
          this.projects = [project, ...this.projects];
          this.form.name = '';
          this.form.description = '';
          this.successMessage = 'Project created successfully.';
        },
        error: () => {
          this.errorMessage = 'Could not create project.';
        }
      });
  }

  get activeProjectsCount(): number {
    return this.projects.filter((project) => project.status !== 'inactive').length;
  }
}
