import {
  Component,
  computed,
  inject,
  OnInit,
  signal,
  ChangeDetectionStrategy, linkedSignal,
} from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import {Task, TaskStatus} from "../../../models/task";
import { TaskFilter } from "../../../features/task-filter/task-filter";
import { TaskList } from "../../../features/task-list/task-list";
import { TaskService } from "../../../services/task-service";
import {catchError, debounceTime, distinctUntilChanged, map, of, startWith, Subject, switchMap, tap} from "rxjs";
import {toSignal} from "@angular/core/rxjs-interop";
import {API_URL} from "../../../app.config";
import {httpResource} from "@angular/common/http";
import {TranslocoDirective} from "@jsverse/transloco";

interface JsonServerPage<T> {
  items: number;
  pages: number;
  data: T[];
}


@Component({
  selector: "app-tasks-page",
  imports: [TaskFilter, TaskList, RouterLink, TranslocoDirective],
  templateUrl: "./tasks-page.html", styleUrl: "./tasks-page.css",
  changeDetection: ChangeDetectionStrategy.Eager
})
export class TasksPage implements OnInit {
  readonly taskService = inject(TaskService);
  private readonly router = inject(Router);
  private readonly apiUrl = inject(API_URL);

  searchInput = signal("");
  selectedStatus = signal<TaskStatus | "all">("all");
  sortDirection = signal<"asc" | "desc">("asc");

  private readonly searchInput$ = new Subject<string>();
  private readonly query = toSignal(
      this.searchInput$.pipe(debounceTime(3000), distinctUntilChanged()),
      { initialValue: "" },
  );

  page = linkedSignal({
    source: () => [this.query(), this.selectedStatus(), this.sortDirection()],
    computation: () => 1,
  });

  tasksResource = httpResource<JsonServerPage<Task>>(() => ({
    url: `${this.apiUrl}/tasks`,
    params: {
      ...(this.query() && { "title:contains": this.query() }),
      ...(this.selectedStatus() !== "all" && { status: this.selectedStatus() }),
      _sort: this.sortDirection() === "asc" ? "title" : "-title",
      _page: this.page(),
      _per_page: 5,
    },
  }));

  tasks = computed(() => this.tasksResource.value()?.data ?? []);
  pages = computed(() => this.tasksResource.value()?.pages ?? 1);

  stats = computed(() => {
    const allTasks = this.taskService.tasks();
    return {
      total: allTasks.length,
      pending: allTasks.filter((t) => t.status === "pending").length,
      inProgress: allTasks.filter((t) => t.status === "in-progress").length,
      done: allTasks.filter((t) => t.status === "done").length,
    };
  });

  ngOnInit() {
    this.taskService.loadTasks();
  }

  onSearchInput(search: string) {
    this.searchInput$.next(search.trim());
  }

  toggleSortDirection() {
    this.sortDirection.update((d) => (d === "asc" ? "desc" : "asc"));
  }

  toggleStatus(taskId: string) {
    const next: Record<TaskStatus, TaskStatus> = {
      pending: "in-progress",
      "in-progress": "done",
      done: "pending",
    };
    const task = this.tasks().find((t) => t.id === taskId);
    if (!task) {
      return;
    }
    this.taskService
        .updateTask(taskId, { ...task, status: next[task.status] })
        .subscribe(() => this.tasksResource.reload());
  }

  onEdit(id: string) {
    this.router.navigate(["/tasks", id, "edit"]);
  }

  onDelete(id: string) {
    this.taskService.deleteTask(id).subscribe(() => this.tasksResource.reload());
  }

  onDetails(id: string) {
    this.router.navigate(["/tasks", id]);
  }
}
