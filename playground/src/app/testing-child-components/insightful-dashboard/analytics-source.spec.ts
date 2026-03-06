import { TestBed } from '@angular/core/testing';

import { AnalyticsSource } from './analytics-source';

describe('AnalyticsSource', () => {
  let service: AnalyticsSource;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AnalyticsSource);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
