import { Component, computed, inject, input, output, viewChild } from "@angular/core";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@angular/aria/menu";
import { OverlayModule } from "@angular/cdk/overlay";
import { Task } from "../../models/task";
import { StatusLabelPipe } from "../../pipes/status-label-pipe";
import { TruncatePipe } from "../../pipes/truncate-pipe";
import { UserService } from "../../services/user-service";

@Component({
  selector: "app-task-card",
  imports: [Menu, MenuContent, MenuItem, MenuTrigger, OverlayModule, StatusLabelPipe, TruncatePipe],
  templateUrl: "./task-card.html",
  styleUrl: "./task-card.css",
})
export class TaskCard {
  task = input.required<Task>();
  statusToggled = output<string>();
  editClicked = output<string>();
  deleteClicked = output<string>();
  detailsClicked = output<string>();

  actions = viewChild<Menu<string>>("actions");

  // @if odlučuje postoji li akcija (UX) – backend i dalje mora provjeriti prava
  private readonly userService = inject(UserService);
  canDelete = computed(() => !!this.userService.currentUser());

  // itemSelected radi i za miš i za Enter/Space – (click) na stavci radi samo mišem
  onSelect(value: string | undefined): void {
    if (value === "edit") this.editClicked.emit(this.task().id);
    if (value === "delete") this.deleteClicked.emit(this.task().id);
  }
}