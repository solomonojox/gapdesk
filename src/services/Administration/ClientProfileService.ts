// /* eslint-disable @typescript-eslint/no-explicit-any */
import { ClientProfileType } from "../../types/clientProfileType";
import api from "../api";

export const ClientProfileService = {
    getProfile: async (): Promise<ClientProfileType> => {
        try {
            const response = await api.get("/admin/odata/ClientProfile");

            return response.data[0];
        } catch (error: any) {
            console.log(error);
            throw error
        }
    },

    create: async (data: Omit<ClientProfileType, "id">): Promise<any> => {
        try {
            const response = await api.post("/admin/api/ClientProfile", data);
            // console.log(response.data);
            return response.data;
        } catch (error: any) {
            throw error;
        }
    },

    import: async (formData: FormData): Promise<any> => {
        try {
            const response = await api.post("/customer/api/User/ImportAdminUserFromExcel", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            return response.data;
        } catch (error: any) {
            throw error;
        }
    },

    update: async (data: any): Promise<any> => {
        try {
            // data.id = id;
            const response = await api.put(`/admin/api/ClientProfile`, data);

            // console.log(response.data);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/admin/api/AdminUser/${id}`);
        } catch (error) {
            throw error;
        }
    },
};