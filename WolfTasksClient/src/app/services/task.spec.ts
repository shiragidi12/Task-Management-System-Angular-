import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { TaskService } from './task';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.setItem('wolfTasksToken', 'test-token');

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });

    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.removeItem('wolfTasksToken');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch tasks with optional project filter and auth header', () => {
    service.getTasks(5).subscribe((tasks) => {
      expect(tasks).toEqual([{ id: 1, title: 'Plan sprint' }]);
    });

    const req = httpMock.expectOne((request) =>
      request.url === 'http://localhost:3000/api/tasks' &&
      request.params.get('projectId') === '5'
    );

    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe('Bearer test-token');

    req.flush([{ id: 1, title: 'Plan sprint' }]);
  });

  it('should create a task using snake_case payload', () => {
    service.createTask({
      projectId: 7,
      title: 'Write tests',
      description: 'Add coverage',
      status: 'in_progress',
      priority: 'high',
      assigneeId: 2,
      dueDate: '2026-06-01',
      orderIndex: 1
    }).subscribe((task) => {
      expect(task).toEqual({ id: 11, title: 'Write tests' });
    });

    const req = httpMock.expectOne('http://localhost:3000/api/tasks');

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      projectId: 7,
      title: 'Write tests',
      description: 'Add coverage',
      status: 'in_progress',
      priority: 'high',
      assigneeId: 2,
      dueDate: '2026-06-01',
      orderIndex: 1
    });

    req.flush({ id: 11, title: 'Write tests' });
  });

  it('should update a task with allowed fields', () => {
    service.updateTask(9, { status: 'done', priority: 'low' }).subscribe((task) => {
      expect(task).toEqual({ id: 9, status: 'done' });
    });

    const req = httpMock.expectOne('http://localhost:3000/api/tasks/9');

    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual({ status: 'done', priority: 'low' });

    req.flush({ id: 9, status: 'done' });
  });

  it('should delete a task', () => {
    service.deleteTask(9).subscribe((response) => {
      expect(response).toBeUndefined();
    });

    const req = httpMock.expectOne('http://localhost:3000/api/tasks/9');

    expect(req.request.method).toBe('DELETE');

    req.flush(null);
  });
});
