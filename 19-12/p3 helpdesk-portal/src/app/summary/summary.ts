import { Component, inject } from '@angular/core';
import { TicketService } from '../services/ticket.service';

@Component({
  selector: 'app-summary',
  imports: [],
  templateUrl: './summary.html',
  styleUrl: './summary.css'
})
export class Summary {
  ticketService = inject(TicketService);
}