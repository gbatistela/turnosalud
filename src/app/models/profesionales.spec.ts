import { TestBed } from '@angular/core/testing';

import { Profesionales } from './profesionales';

describe('Profesionales', () => {
  let service: Profesionales;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Profesionales);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
