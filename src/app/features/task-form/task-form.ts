import {
  Component,
  inject,
  input,
  output,
  signal,
  effect,
  ChangeDetectionStrategy,
} from "@angular/core";
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from "@angular/forms";
import { Task, TaskStatus } from "../../models/task";

export function futureDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    const date = new Date(control.value);
    return date > new Date() ? null : { futureDate: true };
  };
}

export function doneMeansDateRequired(
  group: AbstractControl,
): ValidationErrors | null {
  const status = group.get("status")?.value;
  const dueDate = group.get("dueDate")?.value;
  if (status === "done" && !dueDate) {
    return { doneMeansDateRequired: true };
  }
  return null;
}

@Component({
  selector: "app-task-form",
  imports: [ReactiveFormsModule],
  templateUrl: "./task-form.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./task-form.css",
})
export class TaskForm {
  initialValue = input<Partial<Task>>();
  submitLabel = input<string>("Dodaj");
  createTask = output<Partial<Task>>();

  private fb = inject(NonNullableFormBuilder);

  form = this.fb.group(
    {
      title: ["", [Validators.required, Validators.minLength(3)]],
      status: ["pending" as TaskStatus, Validators.required],
      assignee: [undefined as string | undefined],
      dueDate: [undefined as Date | undefined, [futureDateValidator()]],
      tags: this.fb.array<string>([]),
    },
    {
      validators: doneMeansDateRequired,
    },
  );

  get tags() {
    return this.form.controls.tags;
  }

  constructor() {
    effect(() => {
      const val = this.initialValue();
      if (val) {
        this.form.patchValue(val);
      }
    });
  }

  addTask() {
    this.createTask.emit(this.form.getRawValue());
    this.form.reset();
    this.tags.clear();
  }

  addTag(): void {
    this.tags.push(
      this.fb.control("", [Validators.required, Validators.minLength(2)]),
    );
  }

  removeTag(index: number): void {
    this.tags.removeAt(index);
  }
}
