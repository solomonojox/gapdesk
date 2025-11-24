import api from "../api";

export const createNewUserPassword = async (data: { password: string, email: string }, domain: string): Promise<any> => {
    try {
        const response = await api.post(`/customer/api/User/AddNewUserPassword`, data, {
            headers: {
                "x-domain": `${domain}`,
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};