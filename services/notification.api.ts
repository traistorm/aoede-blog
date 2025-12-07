import axiosInstance from "./axiosInstance";

export const getUNotifications = async (page: number, size: number) => {
    try {
        const response = await axiosInstance.get(`/api/notification/get-notifications?page=${page}&size=${size}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const fetchNumberNotification = async () => {
    try {
        const response = await axiosInstance.get(`/api/notification/fetch-number-notification`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const maskAsReadNotification = async (notificationId: number) => {
    try {
        const response = await axiosInstance.post(`/api/notification/mark-as-read-notification?notificationId=${notificationId}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};
