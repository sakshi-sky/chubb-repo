import { TestBed } from '@angular/core/testing';
import { Product } from './product';
import { Discount } from '../discount';
import { describe, it, expect, vi } from 'vitest';

describe('Product Component', () => {

  // Arrange: create the component with a MOCK Discount service that returns the given percentage
  function setup(percentage: number) {

    const mockDiscountService = {

      getDiscountPercentage: vi.fn().mockReturnValue(percentage)

    };

    TestBed.configureTestingModule({

      imports: [Product],

      providers: [
        { provide: Discount, useValue: mockDiscountService }
      ]

    });

    const fixture = TestBed.createComponent(Product);

    fixture.detectChanges();

    return { fixture, component: fixture.componentInstance, mockDiscountService };

  }

  // Act: click the button. Assert: check the value, the screen and that the mock was used
  function check(percentage: number, expectedPrice: number, expectedText: string) {

    const { fixture, component, mockDiscountService } = setup(percentage);

    fixture.nativeElement.querySelector('button').click();

    fixture.detectChanges();

    expect(component.finalPrice()).toBe(expectedPrice);

    expect(
      fixture.nativeElement.querySelector('#finalPrice').textContent.trim()
    ).toBe('Final Price: ' + expectedText);

    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalled();

  }

  it('should show ₹1,800 for a 10% discount', () => {

    check(10, 1800, '₹1,800');

  });

  it('should show ₹1,500 for a 25% discount', () => {

    check(25, 1500, '₹1,500');

  });

  it('should show ₹2,000 for a 0% discount', () => {

    check(0, 2000, '₹2,000');

  });

  it('should show ₹1,000 for a 50% discount', () => {

    check(50, 1000, '₹1,000');

  });

  it('should show ₹0 for a 100% discount', () => {

    check(100, 0, '₹0');

  });

});
