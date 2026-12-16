import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-reactive-employeenew',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './reactive-employeenew.html',
  styleUrl: './reactive-employeenew.css'
})
export class ReactiveEmployeenew {

  maxAddresses = 5;

  customerForm = new FormGroup({

    name: new FormControl('Tiya Agarwal', [Validators.required, Validators.minLength(3)]),

    mobile: new FormControl('9876543210', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]),

    addresses: new FormArray([
      new FormControl('12, MG Road, Agra', Validators.required),
      new FormControl('45, Civil Lines, Agra', Validators.required)
    ])

  });

  get addresses() {
    return this.customerForm.controls.addresses;
  }

  addAddress() {
    if (this.addresses.length < this.maxAddresses) {
      this.addresses.push(
        new FormControl('', Validators.required)
      );
    }
  }

  removeAddress(index: number) {
    this.addresses.removeAt(index);
  }

  clearAll() {
    this.addresses.clear();
  }

  submitForm() {
    if (this.customerForm.valid) {
      console.log(this.customerForm.value);
    }
  }

}
