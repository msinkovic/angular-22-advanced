import { Routes } from '@angular/router';
import {NotFound} from './pages/not-found/not-found';
import {TasksPage} from './pages/tasks/tasks-page/tasks-page';
import {TaskNew} from './pages/tasks/task-new/task-new';
import {TaskEdit} from './pages/tasks/task-edit/task-edit';
import {Settings} from './pages/settings/settings';
import {TaskDetails} from './pages/tasks/task-details/task-details';
import {unsavedChangesGuard} from './guards/unsaved-changes-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', title: 'Zadaci', component: TasksPage },
  { path: 'tasks/new', title: 'Novi zadatak', component: TaskNew },
  { path: 'tasks/:id/edit', title: 'Uredi zadatak', component: TaskEdit, canDeactivate: [unsavedChangesGuard] },
  { path: 'tasks/:id', title: 'Detalji zadatka', component: TaskDetails },
  { path: 'settings', title: 'Postavke', component: Settings },
  { path: '**', component: NotFound },
];
