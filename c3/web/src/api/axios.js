import axios from "axios";

// Edna axios instanca za celata aplikacija - URL-to go pisuvame samo na edno mesto
const api = axios.create({
    baseURL: import.meta.env.VITE_URL || "http://localhost:10000",
});

// Pred SEKOE baranje - avtomatski go dodava tokenot (ako postoi)
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if(token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;