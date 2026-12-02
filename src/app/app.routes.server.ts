import { RenderMode, ServerRoute } from "@angular/ssr";

export const serverRoutes: ServerRoute[] = [
  { path: "", renderMode: RenderMode.Prerender },
  { path: "settings", renderMode: RenderMode.Prerender },
  { path: "tasks", renderMode: RenderMode.Server },
  { path: "tasks/:id", renderMode: RenderMode.Server },
  { path: "**", renderMode: RenderMode.Server },
];
