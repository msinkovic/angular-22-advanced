import { inject } from "@angular/core";
import { RedirectCommand, ResolveFn, Router } from "@angular/router";
import { catchError, of } from "rxjs";
import { Task } from "../models/task";
import { TaskService } from "../services/task-service";

export const taskResolver: ResolveFn<Task> = (route) => {
    const taskService = inject(TaskService);
    const router = inject(Router);
    const id = route.paramMap.get("id")!;
    return taskService.getTask(id).pipe(
        catchError(() => of(new RedirectCommand(router.parseUrl("/not-found")))),
    );
};