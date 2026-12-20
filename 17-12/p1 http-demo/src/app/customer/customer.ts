import { Component } from '@angular/core';
import { MaskPipe } from './mask-pipe';

@Component({
  selector: 'app-customer',
  imports: [MaskPipe],
  templateUrl: './customer.html',
})
export class Customer {
  policyNumber = '123456789012';
  accountNumber = '987654321098';
  mobileNumber = '9876543210';
}
