import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Project, ProjectService } from '../../services/project.service';
import { Task, TaskService, UpdateTaskPayload } from '../../services/task';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class TasksComponent implements OnInit {
  private readonly taskService = inject(TaskService);
  private readonly projectService = inject(ProjectService);

  projects: Project[] = [];
  tasks: Task[] = [];
  selectedProjectId = 0;
  editingTaskId: number | null = null;
  errorMessage = '';
  successMessage = '';
  form = {
    title: '',
    description: '',
    status: 'todo' as Task['status'],
    priority: 'normal' as Task['priority'],
    assigneeId: null as number | null,
    dueDate: '',
    orderIndex: 0
  };

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.projectService.getProjects().subscribe({
      next: (projects) => {
        this.projects = projects;
        if (projects.length > 0) {
          this.selectedProjectId = projects[0].id;
          this.loadTasks();
        }
      },
      error: () => {
        this.errorMessage = 'Unable to load projects.';
      }
    });
  }

  loadTasks(): void {
    if (!this.selectedProjectId) {
      this.tasks = [];
      return;
    }

    this.taskService.getTasks(this.selectedProjectId).subscribe({
      next: (tasks) => {
        this.tasks = tasks;
      },
      error: () => {
        this.errorMessage = 'Unable to load tasks.';
      }
    });
  }

  onProjectChange(): void {
    this.loadTasks();
  }

  startCreate(): void {
    this.editingTaskId = null;
    this.form = {
      title: '',
      description: '',
      status: 'todo',
      priority: 'normal',
      assigneeId: null,
      dueDate: '',
      orderIndex: 0
    };
  }

  startEdit(task: Task): void {
    this.editingTaskId = task.id;
    this.form = {
      title: task.title,
      description: task.description ?? '',
      status: task.status,
      priority: task.priority,
      assigneeId: task.assignee_id ?? null,
      dueDate: task.due_date ?? '',
      orderIndex: task.order_index
    };
  }

  submit(): void {
    if (!this.selectedProjectId) {
      this.errorMessage = 'Select a project first.';
      return;
    }

    if (!this.form.title.trim()) {
      this.errorMessage = 'Task title is required.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    if (this.editingTaskId) {
      const payload: UpdateTaskPayload = {
        title: this.form.title.trim(),
        description: this.form.description.trim() || null,
        status: this.form.status,
        priority: this.form.priority,
        assignee_id: this.form.assigneeId,
        due_date: this.form.dueDate || null,
        order_index: this.form.orderIndex
      };

      this.taskService.updateTask(this.editingTaskId, payload).subscribe({
        next: (task) => {
          this.tasks = this.tasks.map((current) => (current.id === task.id ? task : current));
          this.successMessage = 'Task updated successfully.';
          this.startCreate();
        },
        error: () => {
          this.errorMessage = 'Could not update task.';
        }
      });

      return;
    }

    this.taskService
      .createTask({
        projectId: this.selectedProjectId,
        title: this.form.title.trim(),
        description: this.form.description.trim() || null,
        status: this.form.status,
        priority: this.form.priority,
        assigneeId: this.form.assigneeId,
        dueDate: this.form.dueDate || null,
        orderIndex: this.form.orderIndex
      })
      .subscribe({
        next: (task) => {
          this.tasks = [task, ...this.tasks];
          this.successMessage = 'Task created successfully.';
          this.startCreate();
        },
        error: () => {
          this.errorMessage = 'Could not create task.';
        }
      });
  }

  deleteTask(task: Task): void {
    this.taskService.deleteTask(task.id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter((current) => current.id !== task.id);
        this.successMessage = 'Task deleted successfully.';
      },
      error: () => {
        this.errorMessage = 'Could not delete task.';
      }
    });
  }

  get todoTasks(): Task[] {
    return this.tasks.filter((task) => task.status === 'todo');
  }

  get inProgressTasks(): Task[] {
    return this.tasks.filter((task) => task.status === 'in_progress');
  }

  get doneTasks(): Task[] {
    return this.tasks.filter((task) => task.status === 'done');
  }

  get selectedProjectName(): string {
    return this.projects.find((project) => project.id === this.selectedProjectId)?.name ?? 'No project selected';
  }

  get highPriorityTasks(): number {
    return this.tasks.filter((task) => task.priority === 'high').length;
  }

  get totalTasks(): number {
    return this.tasks.length;
  }
}
