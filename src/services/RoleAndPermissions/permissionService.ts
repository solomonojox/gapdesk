import { TicketType } from "../../types/ticketType";
import api from "../api";

export const RoleAndPermissionsService = {
    getAllUnAssignedClaims: async (): Promise<any[]> => {
        try {
            const response = await api.get("/admin/api/Role/GetAllUnAssignedClaims");
            // console.log(response.data)
            return response.data;
        } catch (error: any) {
            console.log(error);
            throw error
        }
    },

    getAllRoles: async (): Promise<any[]> => {
        try {
            const response = await api.get("/admin/api/Role");
            console.log(response.data)
            return response.data;
        } catch (error: any) {
            console.log(error);
            throw error
        }
    },

    getRoleClaimsById: async (roleId: string): Promise<any[]> => {
        try {
            const response = await api.get(`/admin/api/Role/GetRoleClaims/${roleId}`);
            // console.log(response.data)
            return response.data.roleClaims;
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
};