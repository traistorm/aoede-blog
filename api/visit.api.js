import axios from "axios";
import axiosInstance from "./axiosInstance";

export const countVisit = async (token) => {
    try {
        const response = await axiosInstance.post('/api/visit/count-visit', {});
        return response.data;
    } catch (error) {
        console.error('Error create article:', error);
        throw error;
    }
};