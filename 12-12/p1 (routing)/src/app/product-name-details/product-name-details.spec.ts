import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductNameDetails } from './product-name-details';

describe('ProductNameDetails', () => {
  let component: ProductNameDetails;
  let fixture: ComponentFixture<ProductNameDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductNameDetails],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductNameDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
