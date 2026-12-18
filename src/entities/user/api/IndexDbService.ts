import { Injectable } from '@angular/core';
import { ApiInfo, UsersArray } from '../../../types';

@Injectable({
  providedIn: 'root',
})
export class IndexDbService {
  private db: IDBDatabase | null = null;

  openDB(dbName: string, dbVersion: number, storeName: string, keyPath: string): Promise<void> {
    if (!window.indexedDB) {
      return Promise.reject(new Error('IndexedDB не поддерживается'));
    }

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(dbName, dbVersion);

      request.onupgradeneeded = () => {
        const db = request.result;

        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName, { keyPath });
        }
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }
  add(storeName: string, data: UsersArray): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('ДБ не инициализирована'));
        return;
      }
      const transaction = this.db.transaction(storeName, 'readwrite');

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);

      const store = transaction.objectStore(storeName);
      const countRequest = store.count();

      countRequest.onsuccess = () => {
        if (countRequest.result === 0) {
          data.forEach((user) => {
            store.add(user);
          });
        }
      };
    });
  }
  get(storeName: string): Promise<UsersArray> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('ДБ не инициализирована'));
        return;
      }

      const transaction = this.db.transaction(storeName, 'readonly');
      transaction.onerror = transaction.onabort = () => reject(transaction.error);

      const store = transaction.objectStore(storeName);
      const countRequest = store.count();

      countRequest.onsuccess = () => {
        const getRequest = store.getAll();

        getRequest.onsuccess = () => {
          resolve(getRequest.result);
        };
      };
    });
  }
  getPage(storeName: string, { page = 1, countUsers = 5 }: ApiInfo): Promise<UsersArray> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('ДБ не инициализирована'));
        return;
      }

      const transaction = this.db.transaction(storeName, 'readonly');
      transaction.onerror = transaction.onabort = () => reject(transaction.error);

      const store = transaction.objectStore(storeName);
      const countRequest = store.count();

      countRequest.onsuccess = () => {
        const getRequest = store.getAll();

        getRequest.onsuccess = () => {
          const start = (page - 1) * countUsers;
          let skipped = 0;
          const result: UsersArray = [];

          const request = store.openCursor();
          request.onsuccess = () => {
            const cursor = request.result;
            if (!cursor) {
              resolve(result);
              return;
            }

            if (skipped < start) {
              skipped++;
              cursor.continue();
              return;
            }
            result.push(cursor.value);

            if (result.length === countUsers) {
              resolve(result);
              return;
            }

            cursor.continue();
          };
        };
      };
    });
  }
}
