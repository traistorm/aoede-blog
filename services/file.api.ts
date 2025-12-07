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

export const getMusics = async (page: number, size: number) => {
    try {
        const response = await axiosInstance.get(`/api/file/musics/get-musics?page=${page}&size=${size}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getAIMods = async (page: number, size: number) => {
    try {
        const response = await axiosInstance.get(`/api/file/mods/get-ai-mods?page=${page}&size=${size}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const downloadFile = async (path) => {
    try {
        const response = await axiosInstance.get(`/api/file/download-file?path=${path}`, {
            responseType: 'blob', // Để nhận file dưới dạng blob
        });

        // Tạo một URL cho file và tải về
        const blob = new Blob([response.data], { type: response.headers['content-type'] });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = path.split('/').pop(); // Tên file lấy từ phần cuối của path
        link.click();
    } catch (error) {
        console.error("Error downloading file:", error);
        throw error;
    }
};

export const getAudioFile = async (path) => {
    try {
        const response = await axiosInstance.get(`/api/file/download-file?path=${path}`, {
            responseType: 'blob', // Để nhận file nhạc dưới dạng blob
        });
        return response.data; // Trả về dữ liệu dạng blob
    } catch (error) {
        console.error("Error getting audio file:", error);
        throw error;
    }
};