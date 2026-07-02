import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Refrigerateur } from './refrigerateur';

describe('Refrigerateur', () => {
  let component: Refrigerateur;
  let fixture: ComponentFixture<Refrigerateur>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Refrigerateur],
    }).compileComponents();

    fixture = TestBed.createComponent(Refrigerateur);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
