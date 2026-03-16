import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FicheChien } from './fiche-chien';

describe('FicheChien', () => {
  let component: FicheChien;
  let fixture: ComponentFixture<FicheChien>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FicheChien],
    }).compileComponents();

    fixture = TestBed.createComponent(FicheChien);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
