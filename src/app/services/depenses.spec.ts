import { TestBed } from '@angular/core/testing';

import { Depenses } from './depenses';

describe('Depenses', () => {
  let service: Depenses;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Depenses);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
