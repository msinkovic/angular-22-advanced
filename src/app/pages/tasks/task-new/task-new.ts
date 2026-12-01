import { Component, inject, signal } from "@angular/core";
import { Router } from "@angular/router";
import { firstValueFrom } from "rxjs";
import {
  debounce,
  form,
  FormField,
  FormRoot,
  minDate,
  minLength,
  required,
  validate,
  validateHttp,
} from "@angular/forms/signals";
import { API_URL } from "../../../app.config";
import { Task, TaskStatus } from "../../../models/task";
import { TaskService } from "../../../services/task-service";

interface TaskFormModel {
  title: string;
  assignee: string;
  status: TaskStatus;
  dueDate: Date | null;
}

@Component({
  selector: "app-task-new",
  imports: [FormField, FormRoot],
  templateUrl: "./task-new.html",
  styleUrl: "./task-new.css",
})
export class TaskNew {
  private readonly taskService = inject(TaskService);
  private readonly router = inject(Router);
  private readonly apiUrl = inject(API_URL);

  now = new Date();
  todayUtc = new Date(Date.UTC(this.now.getFullYear(), this.now.getMonth(), this.now.getDate()));

  taskModel = signal<TaskFormModel>({
    title: "",
    assignee: "",
    status: "pending",
    dueDate: null,
  });

  taskForm = form(
      this.taskModel,
      (path) => {
        required(path.title, { message: "Naslov je obavezan" });
        minLength(path.title, 3, { message: "Najmanje 3 znaka" });
        minDate(path.dueDate, this.todayUtc, { message: "Datum ne može biti u prošlosti" });

        validate(path.dueDate, ({ value, valueOf }) =>
            valueOf(path.status) === "done" && !value()
                ? { kind: "doneNeedsDate", message: "Završen zadatak mora imati datum" }
                : null,
        );

        debounce(path.title, 300);
        validateHttp(path.title, {
          request: ({ value }) => `${this.apiUrl}/tasks?title=${encodeURIComponent(value())}`,
          onSuccess: (res: Task[]) =>
              res.length > 0 ? { kind: "taken", message: "Zadatak s tim naslovom postoji" } : null,
          onError: () => ({ kind: "network", message: "Provjera nije uspjela" }),
        });
      },
      {
        submission: {
          ignoreValidators: "none",
          action: async (field) => {
            try {
              const { dueDate, ...rest } = field().value();
              const created = await firstValueFrom(
                  this.taskService.createTask({ ...rest, dueDate: dueDate ?? undefined }),
              );
              await this.router.navigate(["/tasks", created.id]);
              return undefined;
            } catch {
              // 4. greška servera: forma ostaje popunjena i prikazuje poruku
              return {
                kind: "createFailed",
                message: "Zadatak nije spremljen. Provjerite podatke i spremite ponovo.",
              };
            }
          },
        },
      },
  );

  onCancel() {
    this.router.navigate(["/tasks"]);
  }
}