import { Component, input, output, signal } from '@angular/core';

import { SupportTickets } from '../support-ticket.model';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [],
  templateUrl: './ticket.component.html',
  styleUrl: './ticket.component.css',
})
export class TicketComponent {
  ticketData = input.required<SupportTickets>();
  ticketExpanded = signal<boolean>(false);
  close = output();

  toggleTicket() {
    this.ticketExpanded.update((ticketExpanded) => !ticketExpanded);
  }

  onMarkAsComplete() {
    this.close.emit();
  }
}
