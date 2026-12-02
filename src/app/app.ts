import {
  Component,
  inject,
  signal,
  ChangeDetectionStrategy,
} from "@angular/core";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { UserService } from "./services/user-service";
import { APP_VERSION } from "./app.config";
import {NotificationService} from "./services/notification";
import {LanguageSwitcher} from "./features/language-switcher/language-switcher";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LanguageSwitcher],
  templateUrl: "./app.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./app.css",
})
export class App {
  readonly userService = inject(UserService);
  readonly notification = inject(NotificationService);
  readonly version = inject(APP_VERSION);

  loginName = signal("");

  onLogin() {
    const name = this.loginName().trim();
    if (!name) {
      return;
    }
    this.userService.login(name);
    this.loginName.set("");
  }
}
