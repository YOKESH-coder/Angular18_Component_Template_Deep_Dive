export interface SupportTickets {
  id: string;
  title: string;
  request: string;
  status: 'open' | 'closed';
}
