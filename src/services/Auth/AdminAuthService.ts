import { adminLoginType } from "../../types/Auth/adminLoginType";
import { adminSignupType } from "../../types/Auth/adminSignupType";
import { otpType } from "../../types/Auth/otpType";
import api from "../api";

export const adminSignUp = async (data: adminSignupType, domain: string): Promise<any> => {
    try {
        const response = await api.post(`/customer/api/User/adminRegistration`, data, {
            headers: {
                "x-domain": `${domain}`,
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const confirmMail = async (data: otpType, domain: string): Promise<any> => {
    try {
        const response = await api.post(`/customer/api/User/ConfirmMail`, data, {
            headers: {
                "x-domain": `${domain}`,
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const resendOtp = async (data: { email: string }, domain: string): Promise<any> => {
    try {
        const response = await api.post(`/customer/api/User/ResendOtp`, data, {
            headers: {
                "x-domain": `${domain}`,
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const forgotPassword = async (data: { email: string }, domain: string): Promise<any> => {
    try {
        const response = await api.post(`/customer/api/User/ForgotPassword`, data, {
            headers: {
                "x-domain": `${domain}`,
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const resetPassword = async (data: { newPassword: string }, token: string): Promise<any> => {
    try {
        const response = await api.post(`/customer/api/User/ResetPassword`, data, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const createNewAdminUser = async (data: { newPassword: string }, token: string): Promise<any> => {
    try {
        const response = await api.post(`/customer/api/User/CreateNewAdminUser`, data, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const adminLogin = async (data: adminLoginType, domain: string): Promise<any> => {
    try {
        const response = await api.post(`/customer/api/User/Login`, data, {
            headers: {
                "x-domain": `${domain}`,
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};