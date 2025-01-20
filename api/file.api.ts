import axios from "axios";
import Cookies from "js-cookie";
import axiosInstance from "./axiosInstance";

export const uploadFile = async (file, type) => {
    try {
        if (!type) {
            type = 'thumbnailImage';
        }
        const formData = new FormData();
        formData.append('file', file); // Thêm file vào FormData
        const response = await axiosInstance.post(`/api/file/upload-file?type=${type}`, formData);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getImageUploaded = async (page: number, size: number) => {
    try {
        const response = await axiosInstance.get(`/api/file/images/get-image-uploaded?page=${page}&size=${size}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const deleteImage = async (imageType, fileName) => {
    try {
        const response = await axiosInstance.post(`/api/file/delete-image?imageType=${imageType}&fileName=${fileName}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};
