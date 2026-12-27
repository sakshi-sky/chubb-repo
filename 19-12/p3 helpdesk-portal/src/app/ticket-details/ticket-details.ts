import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { TicketService } from '../services/ticket.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-ticket-details',
  imports: [RouterLink],
  templateUrl: './ticket-details.html',
  styleUrl: './ticket-details.css'
})
export class TicketDetails {
  route = inject(ActivatedRoute);
  ticketService = inject(TicketService);
  auth = inject(AuthService);

  params = toSignal(this.route.paramMap);

  id = computed(() => Number(this.params()?.get('id')));

  ticket = computed(() =>
    this.ticketService.getTicket(this.id())
  );

  resolveTicket() {
    if (this.auth.isAdmin()) {
      this.ticketService.resolveTicket(this.id());
    }
  }
}