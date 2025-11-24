export interface TicketFormData {
    customerName: string;
    email: string;
    subject: string;
    priority: string;
    category: string;
    assignTo: string;
    tags: string[];
    description: string;
}