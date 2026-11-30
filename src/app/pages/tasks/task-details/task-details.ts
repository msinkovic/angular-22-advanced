import {
  Component,
  computed,
  inject,
  input,
  ChangeDetectionStrategy,
} from "@angular/core";
import { RouterLink } from "@angular/router";
import { Task } from "../../../models/task";
import { TaskService } from "../../../services/task-service";

@Component({
  selector: "app-task-details",
  imports: [RouterLink],
  templateUrl: "./task-details.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./task-details.css",
})
export class TaskDetails {
  id = input.required<string>();

  private readonly taskService = inject(TaskService);

  task = computed<Task | undefined>(() =>
    this.taskService.tasks().find((t) => t.id === this.id()),
  );
}
