import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PageTable } from '../pages/page-table/page-table';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PageTable],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
