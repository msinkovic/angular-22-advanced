import {computed, inject, Injectable, Service} from "@angular/core";
import {UserService} from "./user-service";

@Injectable({ providedIn: "root" })
export class AuthService {
    private readonly userService = inject(UserService);

    readonly token = computed(() => {
        const user = this.userService.currentUser();
        return user ? `demo-token-${user.id}` : null;
    });
}
