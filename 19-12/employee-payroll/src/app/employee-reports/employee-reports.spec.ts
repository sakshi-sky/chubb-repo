import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeReports } from './employee-reports';

describe('EmployeeReports', () => {
  let component: EmployeeReports;
  let fixture: ComponentFixture<EmployeeReports>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeReports],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeReports);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
