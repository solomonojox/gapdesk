// /* eslint-disable @typescript-eslint/no-explicit-any */
import { AdminUserType, AdminUserTypeCreate } from "../../types/adminUserType";
import api from "../api";

export const AdminUserService = {
    getAll: async (): Promise<any[]> => {
        try {
            const response = await api.get("/admin/api/GetAdminUsers");
            // console.log(response.data);
            return response.data;
        } catch (error: any) {
            console.log(error);
            throw error
        }
    },

    create: async (data: AdminUserTypeCreate): Promise<any> => {
        try {
            const response = await api.post("/customer/api/User/CreateNewAdminUser", data);
            return response.data;
        } catch (error: any) {
            throw error;
        }
    },

    getRoles: async (): Promise<any[]> => {
        try {
            const response = await api.get("/admin/api/Role");
            // console.log(response.data);
            return response.data;
        } catch (error: any) {
            console.log(error);
            throw error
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

    update: async (id: number, data: any): Promise<any> => {
        try {
            // data.id = id;
            const response = await api.put(`/admin/api/AdminUser/${id}`, data);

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

    resetPasswordByAdmin: async (data: { newPassword: string, userId: string, enforceChangePassword: boolean }): Promise<void> => {
        try {
            await api.post(`/customer/api/User/ResetPasswordByAdmin`, data);
        } catch (error) {
            throw error;
        }
    },

    resetPassword: async (data: { newPassword: string }): Promise<any> => {
        try {
            const response = await api.post(`/customer/api/User/ResetPassword`, data);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};