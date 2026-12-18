import { Injectable, signal } from '@angular/core';
import { UsersArray } from '../../../types';

@Injectable({
  providedIn: 'root',
})
export class UserState {
  loading = signal(false);
  error = signal<string | null>(null);
  users = signal<UsersArray>([]);
  page = signal<number>(1);
}
