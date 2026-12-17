
import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

// Automatically attach JWT to protected API requests
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("finsight_token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default API;
