import {
  Component,
  computed,
  inject,
  OnInit,
  signal,
  ChangeDetectionStrategy,
} from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import {Task, TaskStatus} from "../../../models/task";
import { TaskFilter } from "../../../features/task-filter/task-filter";
import { TaskList } from "../../../features/task-list/task-list";
import { TaskService } from "../../../services/task-service";
import {catchError, debounceTime, distinctUntilChanged, map, of, startWith, Subject, switchMap, tap} from "rxjs";
import {toSignal} from "@angular/core/rxjs-interop";

@Component({
  selector: "app-tasks-page",
  imports: [TaskFilter, TaskList, RouterLink],
  templateUrl: "./tasks-page.html", styleUrl: "./tasks-page.css",
  changeDetection: ChangeDetectionStrategy.Eager
})
export class TasksPage implements OnInit {
  readonly taskService = inject(TaskService);
  private readonly router = inject(Router);

  searchInput = signal("");
  selectedStatus = signal<TaskStatus | "all">("all");
  sortDirection = signal<"asc" | "desc">("asc");

  searchInput$ = new Subject<string>()

  private searchState = toSignal(
      this.searchInput$.pipe(
          debounceTime(3000),
          distinctUntilChanged(),
          switchMap(q =>
              !q.trim()
                  ? of({ loading: false, results: null })
                  : this.taskService.search(q).pipe(
                      map(results => ({ loading: false, results })),
                      startWith({ loading: true, results: null }),
                      catchError(() => of({ loading: false, results: [] as Task[] })),
                  )
          ),
      ),
      { initialValue: { loading: false, results: null as Task[] | null } },
  );

  searchLoading = computed(() => this.searchState().loading);

  filteredTasks = computed(() => {
    const status = this.selectedStatus();
    const source = this.searchState().results ?? this.taskService.tasks();
    return source.filter(t => status === "all" || t.status === status);
  });

  stats = computed(() => {
    const allTasks = this.taskService.tasks();
    return {
      total: allTasks.length,
      pending: allTasks.filter((t) => t.status === "pending").length,
      inProgress: allTasks.filter((t) => t.status === "in-progress").length,
      done: allTasks.filter((t) => t.status === "done").length,
    };
  });

  sortedTasks = computed(() => {
    const dir = this.sortDirection();
    return [...this.filteredTasks()].sort((a, b) =>
      dir === "asc"
        ? a.title.localeCompare(b.title)
        : b.title.localeCompare(a.title),
    );
  });

  ngOnInit() {
    this.taskService.loadTasks();
  }

  onSearchInput(search: string) {
    // this.searchInput.set(search);
    this.searchInput$.next(search);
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
    const task = this.taskService.tasks().find((t) => t.id === taskId);
    if (!task) {
      return;
    }
    this.taskService.updateTask(taskId, { ...task, status: next[task.status] });
  }

  onEdit(id: string) {
    this.router.navigate(["/tasks", id, "edit"]);
  }

  onDelete(id: string) {
    this.taskService.deleteTask(id);
  }

  onDetails(id: string) {
    this.router.navigate(["/tasks", id]);
  }
}
