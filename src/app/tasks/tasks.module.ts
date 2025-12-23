import { NgModule } from "@angular/core";
import { TasksComponent } from "./tasks.component";
import { TaskComponent } from "./task/task.component";
import { AddTasksComponent } from "./add-tasks/add-tasks.component";
import { SharedModule } from "../shared/card/shared.module";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@NgModule({
    declarations : [TasksComponent,
    TaskComponent,
    AddTasksComponent],
    exports : [TasksComponent],
    imports : [CommonModule,FormsModule,SharedModule]
})
export class TasksModule {}