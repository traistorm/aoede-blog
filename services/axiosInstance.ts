import axios from 'axios';

// Tạo instance mặc định
const axiosInstance = axios.create();

// Interceptor để set baseURL + token động
axiosInstance.interceptors.request.use(
    function (config) {
        const url = config.url ?? "";

        // Chọn baseURL dựa theo URL gọi
        if (url.startsWith("/traistorm-bot/api")) {
            config.baseURL = process.env.NEXT_PUBLIC_API_TRAISTORM_BOT_HOST;
        } else if (url.startsWith("/api")) {
            config.baseURL = process.env.NEXT_PUBLIC_API_HOST;
        }

        // Token
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    function (error) {
        return Promise.reject(error);
    }
);

export default axiosInstance;
