import {Injectable, signal} from '@angular/core';
import {User} from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly _currentUser = signal<User | null>(null);

  currentUser = this._currentUser.asReadonly();

  login(name: string): void {
    this._currentUser.set({ id: Date.now(), name });
  }

  logout(): void {
    this._currentUser.set(null);
  }
}
