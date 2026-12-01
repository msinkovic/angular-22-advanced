import {
  Component,
  computed,
  inject,
  input,
  ViewChild,
  ChangeDetectionStrategy,
} from "@angular/core";
import { Router } from "@angular/router";
import { Task } from "../../../models/task";
import { TaskForm } from "../../../features/task-form/task-form";
import { TaskService } from "../../../services/task-service";
import { HasUnsavedChanges } from "../../../guards/unsaved-changes-guard";

@Component({
  selector: "app-task-edit",
  imports: [TaskForm],
  templateUrl: "./task-edit.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./task-edit.css",
})
export class TaskEdit implements HasUnsavedChanges {
  @ViewChild(TaskForm) taskFormRef!: TaskForm;

  id = input.required<string>();

  private readonly taskService = inject(TaskService);
  private readonly router = inject(Router);

  task = computed(() =>
    this.taskService.tasks().find((t) => t.id === this.id()),
  );

  hasUnsavedChanges(): boolean {
    return this.taskFormRef?.form.dirty ?? false;
  }

  onSave(data: Partial<Task>) {
    const id = this.task()?.id;
    if (id === undefined) return;
    this.taskService
        .updateTask(id, data)
        .subscribe(() => this.router.navigate(["/tasks"]));
  }

  onCancel() {
    this.router.navigate(["/tasks"]);
  }
}
