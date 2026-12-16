import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveEmployeenew } from './reactive-employeenew';

describe('ReactiveEmployeenew', () => {
  let component: ReactiveEmployeenew;
  let fixture: ComponentFixture<ReactiveEmployeenew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveEmployeenew],
    }).compileComponents();

    fixture = TestBed.createComponent(ReactiveEmployeenew);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
