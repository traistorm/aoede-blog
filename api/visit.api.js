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

export const getVisitByCountry = async (date) => {
    try {
        const response = await axiosInstance.get('/api/visit/get-visit-by-country?date=' + date);
        return response.data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
};