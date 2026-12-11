import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalcComp } from './calc-comp';

describe('CalcComp', () => {
  let component: CalcComp;
  let fixture: ComponentFixture<CalcComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalcComp],
    }).compileComponents();

    fixture = TestBed.createComponent(CalcComp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
