import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaProfesionales } from './lista-profesionales';

describe('ListaProfesionales', () => {
  let component: ListaProfesionales;
  let fixture: ComponentFixture<ListaProfesionales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaProfesionales],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaProfesionales);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
