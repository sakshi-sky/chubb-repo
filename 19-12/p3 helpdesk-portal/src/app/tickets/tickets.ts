import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TicketService } from '../services/ticket.service';

@Component({
  selector: 'app-tickets',
  imports: [FormsModule, RouterLink],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css'
})
export class Tickets {
  ticketService = inject(TicketService);

  priority = signal('All');

  filteredTickets = computed(() => {
    const tickets = this.ticketService.tickets();

    if (this.priority() === 'All') {
      return tickets;
    }

    return tickets.filter(
      ticket => ticket.priority === this.priority()
    );
  });
}