import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { usersDataApi } from '../data';
import { IndexDbService } from '../entities/user';
import { PageTable } from '../pages/page-table/page-table';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PageTable],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private dbService = inject(IndexDbService);
  async ngOnInit() {
    await this.dbService.openDB('store', 1, 'users', 'login.uuid');
    await this.dbService.add('users', usersDataApi);
    const users = await this.dbService.get('users');
    console.log(users);
  }
}
