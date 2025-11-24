import api from "./api";

export const fileUpload = async (formData: FormData): Promise<any> => {
    try {
        const response = await api.post("/admin/api/FileUpload", formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        // console.log(response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const fileDownload = async (data: any): Promise<any> => {
    try {
        const response = await api.post("/admin/api/FileUpload/Download", data);
        return response.data;
    } catch (error) {
        throw error;
    }
};