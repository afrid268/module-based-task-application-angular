import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-add-tasks',
  templateUrl: './add-tasks.component.html',
  styleUrl: './add-tasks.component.css',
  standalone: false,
})
export class AddTasksComponent {
  @Input() _showAddModal !: boolean;
  @Input({required : true}) _userid !: string;
  @Output() _showAddModalChange = new EventEmitter<boolean>();

  enteredTitle = '';
  enteredSummary='';
  enteredDate='';

private taskService = inject(TasksService);

  ngOnInit(): void {
    
  }
  
  closeModal(){
    this._showAddModalChange.emit(false);
  }

  onSubmit(){
    this.taskService.addTask({
      title: this.enteredTitle,
      summary: this.enteredSummary,
      date: this.enteredDate
    },this._userid);
    this.closeModal();
  }

}
