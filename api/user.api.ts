import axios from "axios";
import Cookies from "js-cookie";
import axiosInstance from "./axiosInstance";

export const login = async (username, password) => {
    const host = process.env.NEXT_PUBLIC_API_HOST;
    return axios.post(
        host + "/api/user/login", null, {
            params: {
                username: username,
                password: password
            }
        }
    );
};

export const signUp = async (username, password) => {
    let signUpDTO = {
        username: username,
        password: password
    }
    try {
        const response = await axiosInstance.post('/api/user/sign-up', signUpDTO);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const checkLogin = async (token) => {
    const host = process.env.NEXT_PUBLIC_API_HOST;
    return axios.post(
        host + "/api/user/check-login", null, {
            params: {
                token: token
            }
        }
    );
};

export const getProfile = async (profileId) => {
    try {
        const response = await axiosInstance.get('/api/user/get-profile?profileId=' + profileId);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getProfileByUsername = async (username) => {
    try {
        const response = await axiosInstance.get('/api/user/get-profile-by-username?username=' + username);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const updateProfileUser = async (profile) => {
    try {
        const response = await axiosInstance.post('/api/user/update-information', profile);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const updateAvatarUser = async (profile) => {
    try {
        const response = await axiosInstance.post('/api/user/update-avatar', profile);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const changePasswordUser = async ({currentPassword, newPassword, newPasswordRe}) => {
    try {
        const params = {
            currentPassword: currentPassword, // Mật khẩu hiện tại
            newPassword: newPassword,        // Mật khẩu mới
            newPasswordRe: newPasswordRe // Xác nhận mật khẩu mới
        };

        const response = await axiosInstance.post('/api/user/change-password', null, { params });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getAuthorCombobox = async () => {
    try {
        const response = await axiosInstance.get('/api/user/get-author-combobox');
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getUsers = async (page: number, size: number) => {
    try {
        const response = await axiosInstance.get(`/api/user/get-users?page=${page}&size=${size}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const deleteUser = async (userId: number) => {
    try {
        const response = await axiosInstance.delete(`/api/user/delete-user?userId=${userId}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const resetPassword = async (userId: number) => {
    try {
        const response = await axiosInstance.post(`/api/user/reset-password?userId=${userId}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const inactiveUser = async (userId: number) => {
    try {
        const response = await axiosInstance.post(`/api/user/inactive-user?userId=${userId}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const activeUser = async (userId: number) => {
    try {
        const response = await axiosInstance.post(`/api/user/active-user?userId=${userId}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};
