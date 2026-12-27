import { TestBed } from '@angular/core/testing';
import { Library } from './library';
import { describe, it, expect, beforeEach } from 'vitest';

describe('Library Service', () => {

  let service: Library;

  beforeEach(() => { // Arrange: a new service with 50 books for every test
    service = TestBed.inject(Library);
  });

  it('should check the initial book count', () => {

    expect(service.getAvailableBooks()).toBe(50);

  });

  it('should add 10 books', () => {

    service.addBooks(10); // Act

    expect(service.getAvailableBooks()).toBe(60); // Assert

  });

  it('should borrow 5 books', () => {

    service.borrowBooks(5);

    expect(service.getAvailableBooks()).toBe(45);

  });

  it('should reject borrowing 60 books and keep the count at 50', () => {

    let result = service.borrowBooks(60);

    expect(result).toBe(false);
    expect(service.getAvailableBooks()).toBe(50);

  });

  it('should borrow 10 books and return 5', () => {

    service.borrowBooks(10);
    service.returnBooks(5);

    expect(service.getAvailableBooks()).toBe(45);

  });

  it('should say 20 books are available', () => {

    expect(service.isAvailable(20)).toBe(true);

  });

  it('should say 100 books are not available', () => {

    expect(service.isAvailable(100)).toBe(false);

  });

  it('should reject adding a negative quantity and keep the count at 50', () => {

    let result = service.addBooks(-5);

    expect(result).toBe(false);
    expect(service.getAvailableBooks()).toBe(50);

  });

});
