import { TestBed } from '@angular/core/testing';

import { IndexDbService } from './Index-db-service';

describe('Api', () => {
  let service: IndexDbService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IndexDbService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
