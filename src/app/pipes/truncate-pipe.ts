import { Pipe, PipeTransform } from "@angular/core";

@Pipe({ name: "truncate" })
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, limit = 100, suffix = "..."): string {
    if (!value || value.length <= limit) return value ?? "";
    return value.slice(0, limit).trimEnd() + suffix;
  }
}