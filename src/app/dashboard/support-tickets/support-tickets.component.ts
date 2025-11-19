import { Component } from '@angular/core';

import { NewTicketComponent } from './new-ticket/new-ticket.component';
import { SupportTickets } from './support-ticket.model';
import { TicketComponent } from './ticket/ticket.component';

@Component({
  selector: 'app-support-tickets',
  standalone: true,
  imports: [NewTicketComponent, TicketComponent],
  templateUrl: './support-tickets.component.html',
  styleUrl: './support-tickets.component.css',
})
export class SupportTicketsComponent {
  tickets: SupportTickets[] = [];

  onAdd(ticketData: { title: string; request: string }) {
    const ticket: SupportTickets = {
      id: Math.random().toString(),
      title: ticketData.title,
      request: ticketData.request,
      status: 'open',
    };

    this.tickets.push(ticket);
  }

  onCloseTicket(id: string) {
    this.tickets = this.tickets.map((ticket) => {
      if (ticket.id === id) {
        return {
          ...ticket,
          status: 'closed',
        };
      }
      return ticket;
    });
  }
}
