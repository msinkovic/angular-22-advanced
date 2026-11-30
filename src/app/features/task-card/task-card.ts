import {
  Component,
  input,
  output,
  ChangeDetectionStrategy,
} from "@angular/core";
import { Task } from "../../models/task";

@Component({
  selector: "app-task-card",
  imports: [],
  templateUrl: "./task-card.html",
  styleUrl: "./task-card.css",
})
export class TaskCard {
  task = input.required<Task>();
  statusToggled = output<string>();
  editClicked = output<string>();
  deleteClicked = output<string>();
  detailsClicked = output<string>();
}
