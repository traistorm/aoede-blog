import axiosInstance from "./axiosInstance";

export const reportPost = async (postId: number) => {
    try {
        const response = await axiosInstance.post(`/api/report/report-post?postId=${postId}`, {});
        return response.data;
    } catch (error) {
        throw error;
    }
};