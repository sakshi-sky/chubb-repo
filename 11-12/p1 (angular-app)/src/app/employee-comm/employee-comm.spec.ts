import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeComm } from './employee-comm';

describe('EmployeeComm', () => {
  let component: EmployeeComm;
  let fixture: ComponentFixture<EmployeeComm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeComm],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeComm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
