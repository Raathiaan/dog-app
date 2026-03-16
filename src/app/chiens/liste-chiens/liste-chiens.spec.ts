import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeChiens } from './liste-chiens';

describe('ListeChiens', () => {
  let component: ListeChiens;
  let fixture: ComponentFixture<ListeChiens>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeChiens],
    }).compileComponents();

    fixture = TestBed.createComponent(ListeChiens);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
