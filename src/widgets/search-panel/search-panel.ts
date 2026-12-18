import { Component, inject, signal } from '@angular/core';
import { SearchStateService } from '../../features/serach-label/model/search-label.service';
import { mydebounce } from '../../shared/libs';
import { BaseButton } from '../../shared/ui/base-button/base-button';
import { BaseInput } from '../../shared/ui/base-input/base-input';

@Component({
  selector: 'app-search-panel',
  imports: [BaseButton, BaseInput],
  template: `
    <div class="search-panel">
      <app-base-input placeholder="Введи имя" [(text)]="searchText" (textChange)="handleInput()" />
      <app-base-button (click)="clearButton()">Очистить</app-base-button>
    </div>
  `,
  styleUrl: './search-panel.scss',
})
export class SearchPanel {
  private searchState = inject(SearchStateService);
  searchText = signal('');
  private changeName(name: string): void {
    this.searchState.filterName.set(name);
  }
  private debounceName = mydebounce(() => this.changeName(this.searchText()), 800);

  handleInput = this.debounceName;
  clearButton = () => {
    this.searchText.set('');
    this.debounceName.clearTimer();
    this.changeName('');
  };
}
