// /* eslint-disable @typescript-eslint/no-explicit-any */
import { IssueType } from "../../types/issueType";
import api from "../api";

export const IssueTypeService = {
    getAll: async (): Promise<any[]> => {
        try {
            const response = await api.get("/admin/odata/IssueType");
            // console.log(response.data);
            return response.data;
        } catch (error: any) {
            console.log(error);
            throw error
        }
    },

    create: async (data: Omit<IssueType, "id">): Promise<IssueType> => {
        try {
            const response = await api.post("/admin/api/IssueType", data);
            return response.data;
        } catch (error: any) {
            throw error;
        }
    },

    update: async (id: number, data: any): Promise<any> => {
        try {
            // data.id = id;
            const response = await api.put(`/admin/api/IssueType/${id}`, data);

            return response.data;
        } catch (error) {
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/admin/api/IssueType/${id}`);
        } catch (error) {
            throw error;
        }
    },
};