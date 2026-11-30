import { Component, inject, ChangeDetectionStrategy } from "@angular/core";
import { Router } from "@angular/router";
import { Task } from "../../../models/task";
import { TaskForm } from "../../../features/task-form/task-form";
import { TaskService } from "../../../services/task-service";

@Component({
  selector: "app-task-new",
  imports: [TaskForm],
  templateUrl: "./task-new.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./task-new.css",
})
export class TaskNew {
  private readonly taskService = inject(TaskService);
  private readonly router = inject(Router);

  onSave(task: Partial<Task>) {
    this.taskService.createTask(task);
    this.router.navigate(["/tasks"]);
  }

  onCancel() {
    this.router.navigate(["/tasks"]);
  }
}
