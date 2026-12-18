import { Component } from '@angular/core';
import { SearchLabel } from '../../features/serach-label/ui/search-label';
import { SearchPanel } from '../../widgets/search-panel/search-panel';
@Component({
  selector: 'app-page-table',
  imports: [SearchPanel, SearchLabel],
  templateUrl: './page-table.html',
  styleUrl: './page-table.scss',
})
export class PageTable {}
