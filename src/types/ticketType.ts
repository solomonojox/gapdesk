export interface TicketType {
  customerName: string,
  customerEmail: string,
  subject: string,
  description: string,
  ticketNumber: string,
  assigneeName: string,
  assigneeUserId: string,
  tag: string,
  attachments: [
    {
      attachmentUrl: string,
      description: string
    }
  ]
}