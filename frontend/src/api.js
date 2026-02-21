import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
});
let isRefreshing = false;
let failedQueue = [];
const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};
api.interceptors.request.use(async (config) => {
    const token = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');
    if (token) {
        try {
            const decodedUser = jwtDecode(token);
            const currentTime = Date.now() / 1000;
            if (decodedUser.exp < currentTime + 5) {
                if (!refreshToken) {
                    return config;
                }
                if (isRefreshing) {
                    try {
                        const newToken = await new Promise((resolve, reject) => {
                            failedQueue.push({ resolve, reject });
                        });
                        config.headers.Authorization = `Bearer ${newToken}`;
                        return config;
                    } catch (err) {
                        return Promise.reject(err);
                    }
                }
                isRefreshing = true;
                try {
                    const res = await axios.post(`${api.defaults.baseURL}/auth/refresh`, {
                        refreshToken
                    });
                    const newAccessToken = res.data.accessToken;
                    const newRefreshToken = res.data.refreshToken;
                    localStorage.setItem('accessToken', newAccessToken);
                    if (newRefreshToken) localStorage.setItem('refreshToken', newRefreshToken);
                    processQueue(null, newAccessToken);
                    config.headers.Authorization = `Bearer ${newAccessToken}`;
                    return config;
                } catch (error) {
                    processQueue(error, null);
                    return config;
                } finally {
                    isRefreshing = false;
                }
            } else {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (e) {
            console.error("Token decoding failed", e);
        }
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            window.dispatchEvent(new Event('auth-expired'));
        }
        return Promise.reject(error);
    }
);
export default api;
 