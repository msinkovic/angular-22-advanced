import {
  Component,
  input,
  output,
  ChangeDetectionStrategy,
} from "@angular/core";
import { Task } from "../../models/task";
import { TaskCard } from "../task-card/task-card";

@Component({
  selector: "app-task-list",
  imports: [TaskCard],
  templateUrl: "./task-list.html", styleUrl: "./task-list.css",
})
export class TaskList {
  tasks = input.required<Task[]>();
  statusToggled = output<string>();
  editClicked = output<string>();
  deleteClicked = output<string>();
  detailsClicked = output<string>();
}
