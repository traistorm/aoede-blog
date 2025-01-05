import axiosInstance from "./axiosInstance";

export const createContact = async (contact) => {
    try {
        const response = await axiosInstance.post('/api/contact', contact);
        return response.data;
    } catch (error) {
        console.error('Error create contact:', error);
        throw error;
    }
};
