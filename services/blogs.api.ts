import axios from "axios";
import Cookies from "js-cookie";
import axiosInstance from "./axiosInstance";

export const getPosts = async (page, size, titleSearch, categoryIds) => {
    const host = process.env.NEXT_PUBLIC_API_HOST;
    /*if (Cookies.get("token") !== undefined) {
        let headers = {
            headers: {
                Authorization: Cookies.get("token"),
            },
            params: {},
        };
        return axios.get(
            host + "/services/article/get-article?type=" + type + "&page=" + page, headers
        );
    }*/
    let headers = {
        headers: {
            Authorization: Cookies.get("token"),
        },
        params: {},
    };
    if (!categoryIds) {
        categoryIds = [];
    }
    const params = new URLSearchParams();

    params.append('page', page || 0);
    if (size) params.append('size', size);
    if (titleSearch) params.append('title', titleSearch);
    if (categoryIds && categoryIds.length > 0) params.append('categoryIds', categoryIds.join(','));

    return axios.get(`${host}/api/post/get-post?${params.toString()}`, headers);
};

export const getPostByTitle = async (title) => {
    const host = process.env.NEXT_PUBLIC_API_HOST;
    let headers = {
        headers: {
            Authorization: Cookies.get("token"),
        },
        params: {},
    };
    return axios.get(
        host + "/api/post/get-post-by-title?title=" + title, headers
    );
};

export const getPostSuggest = async (postId: number) => {
    try {
        const response = await axiosInstance.get('/api/post/get-post-suggest?postId=' + postId);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getCategoryCombobox = async () => {
    try {
        const response = await axiosInstance.get('/api/post/get-category-combobox');
        return response.data;
    } catch (error) {
        throw error;
    }
};


export const createPost = async (post) => {
    try {
        const response = await axiosInstance.post('/api/post', post);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const updatePost = async (post) => {
    try {
        const response = await axiosInstance.put(`/api/post/${post.id}`, post);
        return response.data;
    } catch (error) {
        throw error;
    }
};
