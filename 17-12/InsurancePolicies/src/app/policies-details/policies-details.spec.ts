import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PoliciesDetails } from './policies-details';

describe('PoliciesDetails', () => {
  let component: PoliciesDetails;
  let fixture: ComponentFixture<PoliciesDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoliciesDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(PoliciesDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
