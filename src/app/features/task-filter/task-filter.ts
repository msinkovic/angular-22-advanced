import {
  Component,
  input,
  output,
  signal,
  ChangeDetectionStrategy,
} from "@angular/core";
import { TaskStatus } from "../../models/task";

@Component({
  selector: "app-task-filter",
  imports: [],
  templateUrl: "./task-filter.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./task-filter.css",
})
export class TaskFilter {
  sortDirection = input<"asc" | "desc">("asc");
  selectedStatus = input<string>("all");
  searchChanged = output<string>();
  statusChanged = output<TaskStatus | "all">();
  sortDirectionChanged = output<void>();

  searchInput = signal<string>("");

  onSearchInput(event: Event) {
    const search = (event.target as HTMLInputElement).value;
    this.searchChanged.emit(search);
  }

  toggleSortDirection() {
    this.sortDirectionChanged.emit();
  }
}
