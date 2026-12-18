import { Component, OnInit, inject } from '@angular/core';
import { usersDataApi } from '../../data';
import { IndexDbService, UserState } from '../../entities/user';
import { SearchLabel } from '../../features/serach-label/ui/search-label';
import { SearchPanel } from '../../widgets/search-panel/search-panel';

@Component({
  selector: 'app-page-table',
  imports: [SearchPanel, SearchLabel],
  templateUrl: './page-table.html',
  styleUrl: './page-table.scss',
})
export class PageTable implements OnInit {
  private dbService = inject(IndexDbService);
  userState = inject(UserState);

  async ngOnInit() {
    this.userState.loading.set(true);
    this.userState.error.set(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await this.dbService.openDB('store', 1, 'users', 'login.uuid');
      await this.dbService.add('users', usersDataApi);
      const usersFromDb = await this.dbService.getPage('users', {});
      this.userState.users.set(usersFromDb);
      console.log(this.userState.users());
    } catch {
      this.userState.error.set('Не удалось загрузить пользователей');
    } finally {
      this.userState.loading.set(false);
    }
  }
}
