import { Injectable, signal, computed } from '@angular/core';
import { Ticket } from '../models/ticket';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  tickets = signal<Ticket[]>([
    {
      id: 101,
      issue: 'Laptop not working',
      department: 'IT',
      priority: 'High',
      status: 'Open'
    },
    {
      id: 102,
      issue: 'VPN connection failed',
      department: 'Finance',
      priority: 'High',
      status: 'Open'
    },
    {
      id: 103,
      issue: 'Password reset',
      department: 'HR',
      priority: 'Low',
      status: 'Resolved'
    },
    {
      id: 104,
      issue: 'Printer not responding',
      department: 'HR',
      priority: 'Medium',
      status: 'Open'
    },
    {
      id: 105,
      issue: 'Software installation',
      department: 'IT',
      priority: 'Low',
      status: 'Resolved'
    },
    {
      id: 106,
      issue: 'Email access issue',
      department: 'Finance',
      priority: 'Medium',
      status: 'Open'
    }
  ]);

  total = computed(() => this.tickets().length);

  open = computed(() =>
    this.tickets().filter(t => t.status === 'Open').length
  );

  resolved = computed(() =>
    this.tickets().filter(t => t.status === 'Resolved').length
  );

  getTicket(id: number) {
    return this.tickets().find(t => t.id === id);
  }

  resolveTicket(id: number) {
    this.tickets.update(tickets =>
      tickets.map(ticket =>
        ticket.id === id
          ? { ...ticket, status: 'Resolved' }
          : ticket
      )
    );
  }
}