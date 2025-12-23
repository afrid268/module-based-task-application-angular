import { Component, Input } from '@angular/core';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  standalone: false,
})
export class TasksComponent {
  @Input({required : true}) _userid!: string;
  @Input() name?: string;
  showAddModal: boolean = false;

  constructor(private tasksService: TasksService) {}

  get selectedUserTask() {
    return this.tasksService.getUserTasks(this._userid);
  }

  onCreateTask() {
    this.showAddModal = true;
  }
}
