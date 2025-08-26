import { TestBed } from '@angular/core/testing';

import { ServiceInstructorService } from './service-instructor.service';

describe('ServiceInstructorService', () => {
  let service: ServiceInstructorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceInstructorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
