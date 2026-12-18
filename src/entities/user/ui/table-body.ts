import { Component, computed, inject } from '@angular/core';
import { SearchStateService } from '../../../features/serach-label';
import { filteredUsers } from '../../../shared/utils';
import { UserState } from '../model/user-state.service';

@Component({
  selector: '[app-table-body]',
  imports: [],
  templateUrl: './table-body.html',
  styleUrl: './table-body.scss',
})
export class TableBody {
  userState = inject(UserState);
  searchState = inject(SearchStateService);
  filteredUsers = computed(() => {
    console.log(filteredUsers(this.userState.users(), this.searchState.filterName()));
    return filteredUsers(this.userState.users(), this.searchState.filterName());
  });

  formatDate(date: string): string {
    return new Intl.DateTimeFormat('default').format(new Date(date));
  }
}
