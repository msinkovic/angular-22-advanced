import { Component, input, output, signal } from "@angular/core";
import { Task } from "../../models/task";
import { StatusLabelPipe } from "../../pipes/status-label-pipe";
import { TruncatePipe } from "../../pipes/truncate-pipe";
import { ClickOutside } from "../../directives/click-outside";

@Component({
  selector: "app-task-card",
  imports: [StatusLabelPipe, TruncatePipe, ClickOutside],
  templateUrl: "./task-card.html",
  styleUrl: "./task-card.css",
})
export class TaskCard {
  task = input.required<Task>();
  statusToggled = output<string>();
  editClicked = output<string>();
  deleteClicked = output<string>();
  detailsClicked = output<string>();

  menuOpen = signal(false);

  edit(): void {
    this.menuOpen.set(false);
    this.editClicked.emit(this.task().id);
  }

  remove(): void {
    this.menuOpen.set(false);
    this.deleteClicked.emit(this.task().id);
  }
}