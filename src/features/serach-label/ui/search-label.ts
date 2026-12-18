import { Component, inject } from '@angular/core';
import { SearchStateService } from '../model/search-label.service';

@Component({
  selector: 'app-search-label',
  imports: [],
  template: ` <div class="search-label">Поиск по {{ filterName() }}</div> `,
  styleUrl: './search-label.scss',
})
export class SearchLabel {
  private searchState = inject(SearchStateService);
  filterName = this.searchState.filterName;
}
