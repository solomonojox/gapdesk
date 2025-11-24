// /* eslint-disable @typescript-eslint/no-explicit-any */
import { IssueType } from "../../types/issueType";
import { PriorityMatrixType } from "../../types/priorityMatrix";
import api from "../api";

export const PriorityMatrixService = {
    getAll: async (): Promise<any[]> => {
        try {
            const response = await api.get("/admin/odata/PriorityMatrix");
            // console.log(response.data);
            return response.data;
        } catch (error: any) {
            console.log(error);
            throw error
        }
    },

    create: async (data: Omit<PriorityMatrixType, "id">): Promise<PriorityMatrixType> => {
        try {
            const response = await api.post("/admin/api/PriorityMatrix", data);
            return response.data;
        } catch (error: any) {
            throw error;
        }
    },

    update: async (id: number, data: any): Promise<any> => {
        try {
            // data.id = id;
            const response = await api.put(`/admin/api/PriorityMatrix/${id}`, data);

            return response.data;
        } catch (error) {
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/admin/api/PriorityMatrix/${id}`);
        } catch (error) {
            throw error;
        }
    },
};