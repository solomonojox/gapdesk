export interface KnowledgeBaseArticle {
    knowledgeBaseId: number;
    title: string;
    description: string;
    content: string;
    ticketId: number;
    ticket: any;
    createdDate: string;
    lastModifiedDate: string;
}