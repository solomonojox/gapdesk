import api from "./api";

export const KnowledgeBaseService = {
    getAll: async (): Promise<any[]> => {
        try {
            const response = await api.get("/admin/api/Ticket/AddKnowledgeBase");
            // console.log(response.data)
            return response.data;
        } catch (error: any) {
            console.log(error);
            throw error
        }
    },

    addKnowledgeBase: async (data: Omit<any, "id">): Promise<any> => {
        try {
            const response = await api.post("/admin/api/Ticket/AddKnowledgeBase", data);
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

    markAsFeatured: async (data: {knowledgeBaseId: number, isFeatured: boolean}) => {
        try {
            const response = await api.post(`/admin/api/Ticket/AddKnowledgeBaseFeatured`, data);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
};