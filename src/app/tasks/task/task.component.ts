import { Component, inject, Input } from '@angular/core';
import { Task } from '../../models/task';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
  standalone: false,
})
export class TaskComponent {
  @Input({required:true}) _task ! : Task
  private taskService = inject(TasksService);

  onCompleteTask(){
    this.taskService.removeTask(this._task.id);
  }
}
