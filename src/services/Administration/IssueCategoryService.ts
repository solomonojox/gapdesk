// /* eslint-disable @typescript-eslint/no-explicit-any */
import { issueCategoryType } from "../../types/issueCategoryType";
import api from "../api";

export const IssueCategoryService = {
    getAll: async (): Promise<any[]> => {
        try {
            const response = await api.get("/admin/odata/IssueCategory");
            // console.log(response.data)
            return response.data;
        } catch (error: any) {
            console.log(error);
            throw error
        }
    },

    create: async (data: Omit<issueCategoryType, "id">): Promise<issueCategoryType> => {
        try {
            const response = await api.post("/admin/api/IssueCategory", data);
            return response.data;
        } catch (error: any) {
            throw error;
        }
    },

    update: async (id: number, data: any): Promise<any> => {
        try {
            // data.id = id;
            const response = await api.put(`/admin/api/IssueCategory/${id}`, data);

            return response.data;
        } catch (error) {
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/admin/api/IssueCategory/${id}`);
        } catch (error) {
            throw error;
        }
    },
};