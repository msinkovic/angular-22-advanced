import { Routes } from '@angular/router';
import {NotFound} from './pages/not-found/not-found';
import {TasksPage} from './pages/tasks/tasks-page/tasks-page';
import {TaskNew} from './pages/tasks/task-new/task-new';
import {TaskEdit} from './pages/tasks/task-edit/task-edit';
import {Settings} from './pages/settings/settings';
import {TaskDetails} from './pages/tasks/task-details/task-details';
import {unsavedChangesGuard} from './guards/unsaved-changes-guard';
import {authGuard} from "./guards/auth-guard";
import {taskResolver} from "./resolvers/task-resolver";

export const routes: Routes = [
  { path: "", redirectTo: "tasks", pathMatch: "full" },
  { path: "tasks", title: "Zadaci", component: TasksPage },
  {
    path: "tasks/new",
    title: "Novi zadatak",
    canActivate: [authGuard],
    loadComponent: () => import("./pages/tasks/task-new/task-new").then((m) => m.TaskNew),
  },
  {
    path: "tasks/:id/edit",
    title: "Uredi zadatak",
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () => import("./pages/tasks/task-edit/task-edit").then((m) => m.TaskEdit),
  },
  {
    path: "tasks/:id",
    title: "Detalji zadatka",
    resolve: { task: taskResolver },
    loadComponent: () => import("./pages/tasks/task-details/task-details").then((m) => m.TaskDetails),
  },
  {
    path: "settings",
    title: "Postavke",
    loadComponent: () => import("./pages/settings/settings").then((m) => m.Settings),
  },
  { path: "**", component: NotFound },
];