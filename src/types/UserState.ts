import type { UsersArray } from './UsersArray';

export interface UserState {
  loading: boolean;
  error: string | null;
  users: UsersArray;
}
