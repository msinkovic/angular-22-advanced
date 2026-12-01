import { Pipe, PipeTransform } from "@angular/core";
import { TaskStatus } from "../models/task";

const LABELS: Record<TaskStatus, string> = {
  pending: "Na čekanju",
  "in-progress": "U tijeku",
  done: "Završeno",
};

@Pipe({ name: "statusLabel" })
export class StatusLabelPipe implements PipeTransform {
  transform(status: TaskStatus): string {
    return LABELS[status] ?? status;
  }
}
