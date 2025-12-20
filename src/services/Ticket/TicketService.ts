// /* eslint-disable @typescript-eslint/no-explicit-any */
import { KnowledgeBaseArticle } from "../../types/knowledgeBaseType";
import { TicketType } from "../../types/ticketType";
import api from "../api";

export const TicketService = {
    getAll: async (): Promise<any[]> => {
        try {
            const response = await api.get("/admin/odata/Ticket?$expand=issueType");
            // console.log(response.data)
            return response.data;
        } catch (error: any) {
            console.log(error);
            throw error
        }
    },

    create: async (data: Omit<any, "id">): Promise<any> => {
        try {
            const response = await api.post("/admin/api/Ticket", data);
            // console.log(response.data);
            return response.data;
        } catch (error: any) {
            throw error;
        }
    },

    update: async (id: number, data: any): Promise<any> => {
        try {
            // data.id = id;
            const response = await api.put(`/admin/api/Ticket/${id}`, data);

            return response.data;
        } catch (error) {
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/admin/api/Ticket/${id}`);
        } catch (error) {
            throw error;
        }
    },

    takeAction: async (data: { ticketId?: number, assigneeId?: string, issueTypeId?: number, escalatedTo?: string }, action: string): Promise<any> => {
        try {
            const response = await api.post(`/admin/api/Ticket/TicketAction?action=${action}`, data);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    getAllKnowledgeBaseArticles: async (): Promise<KnowledgeBaseArticle[]> => {
        try {
            const response = await api.get(`/admin/odata/KnowledgeBase`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    getFeaturedArticles: async (): Promise<KnowledgeBaseArticle[]> => {
        try {
            const response = await api.get(`/admin/odata/KnowledgeBase/Featured?$expand=knowledgebase`);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};