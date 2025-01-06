import axiosInstance from "./axiosInstance";

export const getCommentsForPost = async (postId) => {
    try {
        const response = await axiosInstance.get('/api/comment/get-post-comments?postId=' + postId, {});
        return response.data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
};

export const createComment = async (comment) => {
    try {
        const response = await axiosInstance.post('/api/comment', comment);
        return response.data;
    } catch (error) {
        console.error('Error create article:', error);
        throw error;
    }
};
