import { TestBed } from '@angular/core/testing';
import { CalcService } from './calc-service';

describe('CalcService', () => {
  let service: CalcService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalcService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the hard coded results', () => {
    expect(service.add()).toBe(7);
    expect(service.sub()).toBe(6);
    expect(service.mul()).toBe(12);
    expect(service.div()).toBe(3);
  });
});
