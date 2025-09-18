import { TestBed } from '@angular/core/testing';

import { Covid } from './covid';

describe('Covid', () => {
  let service: Covid;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Covid);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
