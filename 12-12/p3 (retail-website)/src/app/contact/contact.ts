import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  message = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    text: ''
  };

  subjects = ['Order status', 'Returns and refunds', 'Product question', 'Payment problem', 'Feedback'];

  sent = signal(false);
  reference = signal('');

  send(form: NgForm) {
    // show the error messages instead of sending an incomplete form
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    console.log(this.message);
    this.reference.set('CQ-' + Math.floor(100000 + Math.random() * 900000));
    this.sent.set(true);
    form.resetForm({ name: '', email: '', phone: '', subject: '', text: '' });
  }

  writeAnother() {
    this.sent.set(false);
  }
}
