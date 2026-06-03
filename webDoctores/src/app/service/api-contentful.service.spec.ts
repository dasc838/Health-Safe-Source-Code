import { TestBed } from '@angular/core/testing';

import { ApiContentfulService } from './api-contentful.service';

describe('ApiContentfulService', () => {
  let service: ApiContentfulService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiContentfulService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
