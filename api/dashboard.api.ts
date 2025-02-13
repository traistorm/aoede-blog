import axiosInstance from "./axiosInstance";

export const getVisitByCountry = async (date) => {
    try {
        const response = await axiosInstance.get('/api/visit/get-visit-by-country?date=' + date);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getTopArticleViewCount = async () => {
    try {
        const response = await axiosInstance.get('/api/dashboard/get-top-article-view-count');
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getVisitCountDate = async () => {
    try {
        const response = await axiosInstance.get('/api/dashboard/get-visit-count-date');
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getReportDataCount = async () => {
    try {
        const response = await axiosInstance.get(`/api/dashboard/get-report-data-count`);
        return response.data;
    } catch (error) {
        throw error;
    }
};