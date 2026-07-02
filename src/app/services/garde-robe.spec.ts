import { TestBed } from '@angular/core/testing';

import { GardeRobe } from './garde-robe';

describe('GardeRobe', () => {
  let service: GardeRobe;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GardeRobe);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
