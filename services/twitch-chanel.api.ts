import axiosInstance from "./axiosInstance";

export const getAllTwitchChanel = async () => {
    try {
        const response = await axiosInstance.get('/api/twitch-chanel/get-all-twitch-chanel', {});
        return response.data;
    } catch (error) {
        throw error;
    }
};