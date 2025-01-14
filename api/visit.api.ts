import axios from "axios";
import axiosInstance from "./axiosInstance";

export const countVisit = async () => {
    try {
        const response = await axiosInstance.post('/api/visit/count-visit', {});
        return response.data;
    } catch (error) {
        throw error;
    }
};