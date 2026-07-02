import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GardeRobe } from './garde-robe';

describe('GardeRobe', () => {
  let component: GardeRobe;
  let fixture: ComponentFixture<GardeRobe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GardeRobe],
    }).compileComponents();

    fixture = TestBed.createComponent(GardeRobe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
