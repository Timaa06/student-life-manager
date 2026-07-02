import { TestBed } from '@angular/core/testing';

import { Refrigerateur } from './refrigerateur';

describe('Refrigerateur', () => {
  let service: Refrigerateur;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Refrigerateur);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
