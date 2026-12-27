import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Library {

  private availableBooks = 50;

  getAvailableBooks(): number {
    return this.availableBooks;
  }

  // a quantity must be a whole number greater than zero, otherwise the request is rejected
  private isValidQuantity(quantity: number): boolean {
    return Number.isInteger(quantity) && quantity > 0;
  }

  addBooks(quantity: number): boolean {

    if (!this.isValidQuantity(quantity)) {
      return false;
    }

    this.availableBooks += quantity;

    return true;

  }

  borrowBooks(quantity: number): boolean {

    if (!this.isValidQuantity(quantity) || !this.isAvailable(quantity)) {
      return false;
    }

    this.availableBooks -= quantity;

    return true;

  }

  returnBooks(quantity: number): boolean {

    if (!this.isValidQuantity(quantity)) {
      return false;
    }

    this.availableBooks += quantity;

    return true;

  }

  isAvailable(quantity: number): boolean {
    return quantity <= this.availableBooks;
  }

}
