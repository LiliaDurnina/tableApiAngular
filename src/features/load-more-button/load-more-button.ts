import { Component, inject } from '@angular/core';
import { IndexDbService, UserState } from '../../entities/user';
import { BaseButton } from '../../shared/ui/base-button/base-button';
@Component({
  selector: 'app-load-more-button',
  imports: [BaseButton],
  template: `<app-base-button (clicked)="LoadMore()">Загрузить ещё</app-base-button>`,
  styleUrl: './load-more-button.scss',
})
export class LoadMoreButton {
  private dbService = inject(IndexDbService);
  userState = inject(UserState);

  async LoadMore() {
    this.userState.error.set(null);
    try {
      const usersFromDb = await this.dbService.getPage('users', { page: this.userState.page() });
      this.userState.users.update((value) => [...value, ...usersFromDb]);
      this.userState.page.update((value) => value + 1);
    } catch {
      this.userState.error.set('Не удалось загрузить пользователей');
    }
  }
}
