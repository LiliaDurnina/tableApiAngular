import { Component } from '@angular/core';
import { TableBody } from '../../entities/user/ui/table-body';

@Component({
  selector: 'app-table-content',
  imports: [TableBody],
  templateUrl: './table-content.html',
  styleUrl: './table-content.scss',
})
export class TableContent {}
