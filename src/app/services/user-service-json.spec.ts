import { TestBed } from '@angular/core/testing';
import { UserServiceJson } from './user-service-json';

describe('UserServiceJson', () => {
  let service: UserServiceJson;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserServiceJson);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
