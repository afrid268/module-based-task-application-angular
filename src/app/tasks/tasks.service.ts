import { Injectable } from '@angular/core';
import { NewTaskData } from '../models/task';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private tasks = [
    {
      id: 'T1',
      userId: 'u1',
      title: 'learn angular',
      summary: 'test summary for learning angular task',
      dueDate: '2025-12-31',
    }
  ];

  constructor() {
    const locallyStoredTasks = localStorage.getItem('tasks');
    if(locallyStoredTasks) {
      this.tasks = JSON.parse(locallyStoredTasks);
    }
  }

  getUserTasks(userId: string) {
    return this.tasks.filter((task) => task.userId === userId);
  }

  addTask(taskData: NewTaskData, userId: string) {
    this.tasks.unshift({
      id: new Date().getTime().toString(),
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.date,
      userId: userId,
    });
    this.saveTasks();
  }

  removeTask(taskId: string) {
    this.tasks = this.tasks.filter((x) => x.id !== taskId);
    this.saveTasks();
  }

  private saveTasks(){
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

}
