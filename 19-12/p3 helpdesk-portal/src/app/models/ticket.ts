export interface Ticket {
  id: number;
  issue: string;
  department: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'Resolved';
}