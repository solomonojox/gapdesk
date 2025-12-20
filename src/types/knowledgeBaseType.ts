export interface KnowledgeBaseArticle {
    knowledgeBaseId: number;
    title: string;
    description: string;
    content: string;
    ticketId: number;
    ticket: any;
    createdDate: string;
    lastModifiedDate: string;
    isFeatured?: boolean;
    IsFeatured?: boolean;
    KnowledgeBase?: KnowledgeBase | undefined
}

interface KnowledgeBase {
    KnowledgeBaseId: number;
    Title: string;
    Description: string;
    Content: string;
    TicketId: number;
    Ticket: any;
    CreatedDate: string;
    LastModifiedDate: string;
}