import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Weekday } from './weekday';

describe('Weekday', () => {
  let component: Weekday;
  let fixture: ComponentFixture<Weekday>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Weekday],
    }).compileComponents();

    fixture = TestBed.createComponent(Weekday);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
